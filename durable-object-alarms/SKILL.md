---

name: durable-object-alarms
description: Safety rules for Cloudflare Durable Object alarms so that self-renewing alarm chains always stop and cannot run up a bill. Use when writing, changing, or reviewing code that calls setAlarm or implements alarm(), including schedulers, retries, polling, cleanup, session expiry, and keep-alive logic in Durable Objects.
---

# Durable Object Alarms

An alarm is a persistent timer. It wakes the object without any request, survives deployments and restarts, and is billed each time: the alarm invocation is a request, `setAlarm()` is a storage write, and the running time counts as duration. A chain that renews itself forever costs money in every object that has one.

A Durable Objects spending limit can block new alarms, but it is optional, affects the whole account, takes time to apply, and does not guarantee a maximum bill. Do not rely on it to stop a chain. The code must stop by itself.

## Do Not

- Call `setAlarm()` in the constructor, even behind a `getAlarm()` check. The constructor runs on every wake-up, including the one before `alarm()`, so it can restart a chain that was meant to end.
- Call `setAlarm()` on every exit path of `alarm()`, including `catch` and `finally`.
- Keep a chain alive with "renew it when it is about to expire" logic that has no end.
- Renew at intervals shorter than 60 seconds, unless the user explicitly asks for it and the code states an upper limit.

## Do

- Return without calling `setAlarm()` when no work remains.
- Define the stop condition before writing the renewal: a maximum number of runs, a deadline, or an `active` flag. Keep it in storage, because in-memory values are lost when the object is evicted.
- Start alarms from an explicit action, such as a request or RPC that creates work. Check `getAlarm()` first, because `setAlarm()` replaces the existing alarm.
- Schedule for the next time work is due, instead of waking at a fixed interval to check for work.
- When work is canceled, clear the flag and call `deleteAlarm()`.
- Make the work safe to repeat, because an alarm can run more than once.

```ts
const MAX_RUNS = 20;
const INTERVAL_MS = 5 * 60_000;

async alarm(): Promise<void> {
  const job = await this.ctx.storage.get<Job>("job");
  if (!job?.active) return;

  const runs = job.runs + 1;
  const done = await this.process(job);
  const active = !done && runs < MAX_RUNS && Date.now() < job.deadline;
  await this.ctx.storage.put("job", { ...job, runs, active });

  // Chain stops when the job is done, after MAX_RUNS, or at the deadline.
  if (active) await this.ctx.storage.setAlarm(Date.now() + INTERVAL_MS);
}
```

## Failures

If `alarm()` throws, Cloudflare retries it up to 6 times with increasing delays. Usually, let it throw.

Cloudflare's documentation suggests catching errors and setting a new alarm when retries must continue indefinitely. Do this only with a stored attempt limit and a growing delay. When the limit is reached, record the failure where someone will see it, then stop.

## Tests

Cover at least these cases, using `runDurableObjectAlarm()` from the Workers Vitest integration:

- With no work, `alarm()` runs and `getAlarm()` is `null` afterward.
- The chain stops at its limit, whether that is a run count, a deadline, or a cleared flag.
- Repeated failure does not renew the alarm forever.
- Waking the object without new work does not schedule an alarm.

## Review and Commit

For each `setAlarm()` call, answer: what starts it, what stops it, how often it runs, and how many objects can run it at once. If any answer is missing, the change is not ready.

State in the commit message how the chain stops, for example: "Alarm chain stops when the queue is empty or after 20 runs."

Fixing the code does not always clear alarms that are already scheduled. Each one still fires once, so make sure the new `alarm()` exits cleanly for old stored data.

For wider cost checks, use `cloudflare-billing-audit`.
