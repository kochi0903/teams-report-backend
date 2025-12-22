# Training Management System - Models & API Endpoints

## Database Models

### 1. User Model (Enhanced)
```javascript
{
    email: String (required, unique, lowercase, trim),
    password_hash: String (required),
    first_name: String,
    last_name: String,
    phone: String,
    role: String (enum: ['trainer', 'ta', 'teamLeader', 'manager'], default: 'ta'),
    refresh_token: String,
    is_active: Boolean (default: true),
    manager_id: ObjectId (ref: 'User') // For teamLeaders
    team_leader_id: ObjectId (ref: 'User') // For trainers
    created_at: DateTime,
    updated_at: DateTime
}
```

### 2. Batch Model
```javascript
{
    batch_name: String (required),
    batch_code: String (required, unique),
    start_date: Date (required),
    end_date: Date (required),
    status: String (enum: ['upcoming', 'active', 'completed', 'archived'], default: 'upcoming'),
    trainer_id: ObjectId (ref: 'User', required),
    ta_id: ObjectId (ref: 'User', required),
    team_leader_id: ObjectId (ref: 'User'),
    description: String,
    max_students: Number (default: 30),
    is_active: Boolean (default: true),
    created_at: DateTime,
    updated_at: DateTime
}
```

### 3. BatchAssignment Model
```javascript
{
    batch_id: ObjectId (ref: 'Batch', required),
    user_id: ObjectId (ref: 'User', required),
    role: String (enum: ['trainer', 'ta'], required),
    assigned_date: Date (default: Date.now),
    end_date: Date,
    status: String (enum: ['active', 'completed', 'replaced'], default: 'active'),
    notes: String,
    created_at: DateTime,
    updated_at: DateTime
}
```

### 4. Upskill Model
```javascript
{
    user_id: ObjectId (ref: 'User', required),
    skill_name: String (required),
    category: String (enum: ['technical', 'soft_skill', 'leadership', 'other']),
    completion_date: Date,
    status: String (enum: ['in_progress', 'completed', 'planned'], default: 'planned'),
    duration_hours: Number,
    notes: String,
    created_at: DateTime,
    updated_at: DateTime
}
```

### 5. Report Model
```javascript
{
    batch_id: ObjectId (ref: 'Batch', required),
    submitted_by: ObjectId (ref: 'User', required), // Trainer or TA
    report_type: String (enum: ['daily', 'weekly'], required),
    report_date: Date (required), // Date the report covers
    submission_date: Date (default: Date.now),
    
    // Content fields
    topics_covered: [String],
    attendance_count: Number,
    absent_students: [String],
    student_performance: String (enum: ['excellent', 'good', 'average', 'needs_improvement']),
    challenges_faced: String,
    achievements: String,
    action_items: [String],
    next_plan: String,
    
    // Review fields
    reviewed_by: ObjectId (ref: 'User'), // Team Leader
    review_status: String (enum: ['pending', 'reviewed', 'needs_revision'], default: 'pending'),
    review_comments: String,
    reviewed_at: Date,
    
    // Attachments
    attachments: [{
        file_name: String,
        file_url: String,
        file_type: String
    }],
    
    is_submitted: Boolean (default: true),
    created_at: DateTime,
    updated_at: DateTime
}
```

---

## API Endpoints

### User Management

#### Get All Users
```
GET /api/users
Query Params: ?role=trainer&is_active=true
Response: { success: true, data: [users], count: number }
```

#### Get User by ID
```
GET /api/users/:id
Response: { success: true, data: user }
```

#### Update User
```
PUT /api/users/:id
Body: { first_name, last_name, phone, role, manager_id, team_leader_id, is_active }
Response: { success: true, data: updatedUser }
```

#### Delete User (Soft Delete)
```
DELETE /api/users/:id
Response: { success: true, message: "User deactivated" }
```

#### Get Users by Hierarchy
```
GET /api/users/hierarchy/:managerId
Response: { success: true, data: { teamLeaders: [], trainers: [], tas: [] } }
```

---

### Batch Management

#### Create Batch
```
POST /api/batches
Body: {
    batch_name: String,
    batch_code: String,
    start_date: Date,
    end_date: Date,
    trainer_id: ObjectId,
    ta_id: ObjectId,
    team_leader_id: ObjectId,
    description: String,
    max_students: Number
}
Response: { success: true, data: batch }
```

#### Get All Batches
```
GET /api/batches
Query Params: ?status=active&trainer_id=xyz
Response: { success: true, data: [batches], count: number }
```

#### Get Batch by ID
```
GET /api/batches/:id
Response: { success: true, data: batch }
```

#### Update Batch
```
PUT /api/batches/:id
Body: { batch_name, start_date, end_date, status, trainer_id, ta_id, description }
Response: { success: true, data: updatedBatch }
```

#### Delete Batch
```
DELETE /api/batches/:id
Response: { success: true, message: "Batch deleted" }
```

#### Get Batches by User
```
GET /api/batches/user/:userId
Response: { success: true, data: [batches] }
```

#### Complete Batch
```
PATCH /api/batches/:id/complete
Response: { success: true, data: completedBatch }
```

---

### Batch Assignment Management

#### Create Assignment
```
POST /api/batch-assignments
Body: {
    batch_id: ObjectId,
    user_id: ObjectId,
    role: String,
    assigned_date: Date,
    notes: String
}
Response: { success: true, data: assignment }
```

#### Get Assignments by Batch
```
GET /api/batch-assignments/batch/:batchId
Response: { success: true, data: [assignments] }
```

#### Get Assignment History by User
```
GET /api/batch-assignments/user/:userId
Query Params: ?status=completed
Response: { success: true, data: [assignments] }
```

#### Update Assignment
```
PUT /api/batch-assignments/:id
Body: { end_date, status, notes }
Response: { success: true, data: updatedAssignment }
```

#### Replace Assignment (Replace Trainer/TA in Batch)
```
POST /api/batch-assignments/:id/replace
Body: {
    new_user_id: ObjectId,
    reason: String
}
Response: { success: true, data: { old: assignment, new: assignment } }
```

---

### Upskill Management

#### Create Upskill Record
```
POST /api/upskills
Body: {
    user_id: ObjectId,
    skill_name: String,
    category: String,
    completion_date: Date,
    status: String,
    duration_hours: Number,
    notes: String
}
Response: { success: true, data: upskill }
```

#### Get Upskills by User
```
GET /api/upskills/user/:userId
Query Params: ?status=completed&category=technical
Response: { success: true, data: [upskills] }
```

#### Get All Upskills
```
GET /api/upskills
Query Params: ?status=in_progress
Response: { success: true, data: [upskills], count: number }
```

#### Update Upskill
```
PUT /api/upskills/:id
Body: { completion_date, status, notes }
Response: { success: true, data: updatedUpskill }
```

#### Delete Upskill
```
DELETE /api/upskills/:id
Response: { success: true, message: "Upskill record deleted" }
```

---

### Report Management

#### Create Report (Submit Daily/Weekly Report)
```
POST /api/reports
Body: {
    batch_id: ObjectId,
    report_type: String, // 'daily' or 'weekly'
    report_date: Date,
    topics_covered: [String],
    attendance_count: Number,
    absent_students: [String],
    student_performance: String,
    challenges_faced: String,
    achievements: String,
    action_items: [String],
    next_plan: String,
    attachments: [{
        file_name: String,
        file_url: String,
        file_type: String
    }]
}
Response: { success: true, data: report }
```

#### Get Reports by Batch
```
GET /api/reports/batch/:batchId
Query Params: ?report_type=daily&review_status=pending
Response: { success: true, data: [reports], count: number }
```

#### Get Reports by User (Submitted Reports)
```
GET /api/reports/user/:userId
Query Params: ?report_type=weekly&start_date=2024-01-01&end_date=2024-12-31
Response: { success: true, data: [reports], count: number }
```

#### Get Report by ID
```
GET /api/reports/:id
Response: { success: true, data: report }
```

#### Update Report (Before Review)
```
PUT /api/reports/:id
Body: {
    topics_covered: [String],
    attendance_count: Number,
    challenges_faced: String,
    achievements: String,
    action_items: [String]
}
Response: { success: true, data: updatedReport }
```

#### Delete Report
```
DELETE /api/reports/:id
Response: { success: true, message: "Report deleted" }
```

#### Review Report (Team Leader)
```
PATCH /api/reports/:id/review
Body: {
    review_status: String, // 'reviewed' or 'needs_revision'
    review_comments: String
}
Response: { success: true, data: reviewedReport }
```

#### Get Pending Reports for Review (Team Leader)
```
GET /api/reports/pending-review
Query Params: ?team_leader_id=xyz&report_type=daily
Response: { success: true, data: [reports], count: number }
```

#### Get Reports by Date Range
```
GET /api/reports/date-range
Query Params: ?start_date=2024-01-01&end_date=2024-01-31&batch_id=xyz
Response: { success: true, data: [reports] }
```

#### Get Report Summary by Batch
```
GET /api/reports/summary/batch/:batchId
Response: {
    success: true,
    data: {
        total_reports: Number,
        daily_reports: Number,
        weekly_reports: Number,
        pending_reviews: Number,
        reviewed: Number,
        needs_revision: Number,
        submission_rate: Number
    }
}
```

#### Get My Reports (Current User)
```
GET /api/reports/my-reports
Query Params: ?report_type=daily&review_status=reviewed
Response: { success: true, data: [reports] }
```

#### Get Overdue Reports
```
GET /api/reports/overdue
Query Params: ?team_leader_id=xyz
Response: {
    success: true,
    data: [{
        batch: Object,
        trainer: Object,
        ta: Object,
        missing_reports: [{
            expected_date: Date,
            report_type: String
        }]
    }]
}
```

---

### Dashboard/Analytics Endpoints

#### Get Manager Dashboard
```
GET /api/dashboard/manager/:managerId
Response: {
    success: true,
    data: {
        total_team_leaders: Number,
        total_trainers: Number,
        total_tas: Number,
        active_batches: Number,
        upcoming_batches: Number,
        completed_batches: Number
    }
}
```

#### Get Team Leader Dashboard
```
GET /api/dashboard/team-leader/:teamLeaderId
Response: {
    success: true,
    data: {
        total_trainers: Number,
        total_tas: Number,
        active_batches: [batches],
        team_performance: Object,
        pending_reports: Number,
        reports_needing_review: Number
    }
}
```

#### Get Batch Statistics
```
GET /api/dashboard/batch-stats
Query Params: ?start_date=2024-01-01&end_date=2024-12-31
Response: {
    success: true,
    data: {
        total_batches: Number,
        by_status: { active: Number, completed: Number, upcoming: Number },
        average_duration: Number
    }
}
```

#### Get Report Analytics
```
GET /api/dashboard/report-analytics
Query Params: ?team_leader_id=xyz&start_date=2024-01-01&end_date=2024-12-31
Response: {
    success: true,
    data: {
        total_reports_submitted: Number,
        daily_reports: Number,
        weekly_reports: Number,
        on_time_submissions: Number,
        late_submissions: Number,
        submission_rate: Number,
        by_trainer: [{
            user: Object,
            total_submitted: Number,
            on_time: Number,
            late: Number
        }],
        by_ta: [{
            user: Object,
            total_submitted: Number,
            on_time: Number,
            late: Number
        }]
    }
}
```

---

## Authentication Endpoints (Already Existing)

```
POST /api/auth/signup
POST /api/auth/login
POST /api/auth/refresh-token
POST /api/auth/logout
```

---

## Notes

- All endpoints require authentication (JWT token)
- Role-based access control should be implemented:
  - **Manager**: Full access to all endpoints
  - **Team Leader**: Access to their trainers, TAs, batches, and report reviews
  - **Trainer/TA**: Access to their own data, assigned batches, and report submissions
- Use soft delete for users (set `is_active: false`)
- When a batch is completed, automatically update assignment status
- Maintain assignment history for auditing purposes
- **Report Submission Rules**:
  - Daily reports must be submitted by trainers and TAs for each active batch
  - Weekly reports due every Friday/end of week
  - Team leaders receive notifications for pending reviews
  - Reports can be edited before team leader review
  - Track submission timeliness for performance metrics
- **Report Review Workflow**:
  1. Trainer/TA submits report → status: 'pending'
  2. Team Leader reviews → status: 'reviewed' or 'needs_revision'
  3. If 'needs_revision', Trainer/TA must update and resubmit
- Consider implementing automated reminders for overdue reports
- File attachments should be uploaded to cloud storage (S3, etc.) and URLs stored in database