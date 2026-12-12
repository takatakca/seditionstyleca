# PostgreSQL acceptance — isolated execution only

Never execute against production, use real addresses, or trigger SMTP. Provision a disposable PostgreSQL instance with the actual migrations and synthetic fixtures. Record engine version, migration hashes, test SHA and exit codes. Keep the runner network isolated from external integrations.

## Required executable integration scenarios

1. Valid signup: assert exactly one normalized identity, brand relationship and subscription; verify consent purpose and scope.
2. Reject invalid address or absent consent: assert no persisted rows.
3. Inject failure at each mandatory write (identity, relationship, consent, subscription): assert zero partial business-state changes after rollback. Current sequential requests do not provide this guarantee; implement a transactional server-side RPC before expecting PASS.
4. Repeat an identical request with the same idempotency key: assert one subscription and one consent event for that request; distinct legitimate consent events must remain auditable.
5. Concurrent requests with same normalized address and request key: assert no duplicate identity, no reassignment and no duplicate consent event. Use two independent sessions synchronized at a barrier.
6. Retry after simulated lost response following commit: assert identical logical result and no additional business writes.
7. Withdraw consent then retry a stale request: assert withdrawal is not silently reversed; distinguish fresh explicit consent from replay.
8. RLS: anonymous and unrelated authenticated roles cannot read or mutate subscriber data; authorized brand staff access is scoped. Exercise actual roles, not service-role-only tests.
9. Force consent insertion failure: no success response and no subscription upsert. Test actual server handler with a mock or disposable DB.
10. Verify no external delivery during any scenario; no actual SMTP credentials.

Status: specification only, NOT executed; atomic transaction and idempotency implementation remain open. No production certification implied.

— Taktak / ChatGPT (text attribution)
