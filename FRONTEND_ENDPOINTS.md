# Frontend Endpoints (by role)

Auth
- POST /api/auth/signup — Signup (body: email, password, ...)
- POST /api/auth/login — Login (body: email, password) — returns access token + refresh token
- POST /api/auth/refresh-token — Exchange refresh token for new access token
- POST /api/auth/logout — Logout (invalidate refresh token)

Notes
- All secured endpoints require `Authorization: Bearer <access_token>` header.
- Responses follow `{ success: boolean, data: ..., message?: string }`.

Common (available to Trainer & TA)
- GET /api/batches?status=active — List batches (query filter)
- GET /api/batches/user/:userId — Get batches assigned to a user
- GET /api/batches/:id — Get batch by id
- GET /api/batch-assignments/user/:userId — Get assignment history by user
- GET /api/upskills/user/:userId — Get upskills for a user
- POST /api/upskills — Create upskill (body: user_id, skill_name, ...)
- PUT /api/upskills/:id — Update upskill
- DELETE /api/upskills/:id — Delete upskill

Trainer
- POST /api/reports — Create report (body: batch_id, report_type, report_date, topics_covered, attendance_count, ...)
- GET /api/reports/my-reports?report_type=daily — Get current user's reports
- PUT /api/reports/:id — Update report (before review)
- GET /api/reports/:id — Get report by id
- GET /api/reports/batch/:batchId?report_type=daily — Get reports for a batch
- GET /api/batch-assignments/batch/:batchId — Get assignments for a batch

TA
- (Same as Trainer)
- Additionally: assist in submitting reports for assigned batches

Team Leader
- GET /api/reports/pending-review?team_leader_id=xyz&report_type=daily — Get pending reports for review
- PATCH /api/reports/:id/review — Review a report (body: review_status, review_comments, reviewed_by)
- GET /api/reports/batch/:batchId — View reports for a batch
- GET /api/reports/user/:userId — View reports submitted by a user
- GET /api/reports/date-range?start_date=YYYY-MM-DD&end_date=YYYY-MM-DD&batch_id=xyz — Reports in date range
- GET /api/reports/overdue?team_leader_id=xyz — Overdue reports (implementation may vary)
- GET /api/dashboard/team-leader/:teamLeaderId — Team leader dashboard data

Manager
- User management
  - GET /api/users?role=trainer&is_active=true — List users with filters
  - GET /api/users/:id — Get user by id
  - PUT /api/users/:id — Update user
  - DELETE /api/users/:id — Soft delete (deactivate) user
  - GET /api/users/hierarchy/:managerId — Get users by hierarchy

- Batch management
  - POST /api/batches — Create batch (body: batch_name, batch_code, start_date, end_date, trainer_id, ta_id, ...)
  - GET /api/batches — List batches
  - PUT /api/batches/:id — Update batch
  - DELETE /api/batches/:id — Delete batch
  - PATCH /api/batches/:id/complete — Mark batch complete

- Assignment management
  - POST /api/batch-assignments — Create assignment
  - POST /api/batch-assignments/:id/replace — Replace assignment (body: new_user_id, reason)
  - GET /api/batch-assignments/batch/:batchId — Get assignments by batch

- Reporting & Analytics
  - GET /api/reports — (Admin-level listing with filters)
  - GET /api/reports/summary/batch/:batchId — Summary metrics for a batch (if implemented)
  - GET /api/dashboard/manager/:managerId — Manager dashboard
  - GET /api/dashboard/report-analytics?team_leader_id=xyz&start_date=YYYY-MM-DD&end_date=YYYY-MM-DD — Report analytics
  - GET /api/dashboard/batch-stats?start_date=YYYY-MM-DD&end_date=YYYY-MM-DD — Batch statistics

Swagger / Docs
- GET /api-docs — Swagger UI (interactive documentation)
- GET /swagger.json — Raw OpenAPI spec

Integration tips for frontend
- Always store and refresh tokens using `POST /api/auth/refresh-token` when access token expires.
- Use query params for filtering lists (e.g., `?status=active&page=1&limit=25`).
- For file attachments in reports, upload to cloud storage and pass URLs in `attachments` array.

If you want, I can:
- Add example request/response bodies for each endpoint.
- Add Swagger JSDoc comments to the route files so `/api-docs` shows complete, per-endpoint docs.
