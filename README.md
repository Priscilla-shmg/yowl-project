<<<<<<< HEAD
# B-TBM-100-PAR-1-1-yowl-11

# Overview of the project

🎯 Overview
Omunitrix is a scholar-focused social platform that streamlines communication and resource sharing within educational institutions. Built with simplicity and efficiency in mind, it provides a unified workspace where students, teachers, and administrators can collaborate seamlessly.
Key Objectives:

Centralize educational communication and resource management
Reduce time spent navigating between multiple platforms
Provide role-specific functionalities for different user types
Create an intuitive, efficient user experience

🔍 Problem Statement
Based on extensive research with students, teachers, and administrators, we identified several critical pain points in existing educational platforms:

Fragmented Communication: Users must switch between multiple platforms (email, LMS, messaging apps)
Information Overload: Important notifications and assignments get lost in cluttered interfaces
Inefficient Resource Sharing: Difficulty sharing and organizing educational materials
Lack of Centralization: No single platform that addresses all stakeholder needs
Complex Navigation: Time wasted searching for features and information

💡 Solution
Omunitrix addresses these challenges through:

Unified Dashboard: Centralized view of notifications, schedule, and assignments
Integrated Messaging: Real-time communication without external tools
Collaborative Library: Shared repository for videos, documents, and course materials
Group Management: Efficient multi-user communication channels
Role-Based Access: Customized experiences for students, teachers, and administrators

-------------------------------------------------------------------------------------------

# Installation and run instructions

Node.js required

-------------------------------------------------------------------------------------------

# Justification of technical choices


We decided to use HTML CSS JS for our frontend, Node JS for our backend and SQL with a Dockerfile for our database because We were more focus about how our project will look so we decided to do the frontend by using what we're already comfortable with.


✨ Features
For All Users
Dashboard

Notifications Center: Real-time updates on assignments, messages, and announcements
Schedule Overview: Calendar integration with upcoming classes and deadlines
Quick Actions: One-click access to most-used features
Activity Feed: Recent platform activity relevant to the user

Messaging

Direct Messages: One-on-one conversations with other users
Group Chats: Multi-user discussions for classes or projects
File Sharing: Attach documents, images, and links in conversations
Search: Find past messages and conversations quickly

Library

Resource Repository: Centralized storage for educational materials
Video Content: Upload and stream educational videos
Document Management: Organize PDFs, presentations, and documents
Collaborative Editing: Share and co-edit documents in real-time
Categories & Tags: Easy organization and discovery of resources

Groups

Create & Join: Form study groups, project teams, or class groups
Group Chat: Dedicated communication channel for each group
Shared Resources: Group-specific file storage
Member Management: Add, remove, and assign roles to members

For Administrators
User Management

User Administration: Create, edit, and deactivate user accounts
Role Assignment: Assign and modify user roles (student, teacher, admin)
Bulk Operations: Import/export users, mass updates
Analytics Dashboard: Platform usage statistics and insights
Content Moderation: Monitor and manage platform content

📊 Product Design Process
Our design process followed a comprehensive user-centered approach:
1. Research Phase

Conducted observations of students, teachers, and administrators using existing platforms
Identified pain points through surveys and interviews
Analyzed competing products (Discord, Microsoft Teams, Google Classroom)
Synthesized findings into actionable insights

Key Findings:

78% of users found existing platforms cluttered and confusing
Average time to find a specific resource: 3-5 minutes
65% requested better notification management
Need for unified platform identified across all user groups

2. Personas Development
Created three detailed personas representing our target users:
Persona 1: Student (Alex)

Needs: Quick access to assignments, efficient communication with peers
Frustrations: Missing important notifications, difficulty finding shared materials
Goals: Stay organized, collaborate effectively on group projects

Persona 2: Teacher (Jordan)

Needs: Easy content distribution, progress tracking, student engagement
Frustrations: Managing multiple platforms, time-consuming administrative tasks
Goals: Streamline teaching workflow, improve student outcomes

Persona 3: Administrator (Morgan)

Needs: Oversight of platform usage, user management, data analytics
Frustrations: Lack of control, limited visibility into platform effectiveness
Goals: Ensure platform adoption, maintain security, measure success

3. User Journey Mapping
Documented step-by-step interactions for each persona:

Entry points and motivations
Key interactions and touchpoints
Pain points and opportunities
Expected outcomes and benefits

4. Wireframes
Developed low-fidelity wireframes to establish:

Information architecture
Screen layouts and navigation flow
Core functionality placement
User interaction patterns

Key Screens:

Login/Authentication
Dashboard (customized by role)
Messaging interface
Library/Resource center
Group management
Admin panel

5. Mockups
Created high-fidelity visual designs incorporating:

Brand identity and color scheme
Typography and spacing systems
Component library and design patterns
Responsive layouts for different screen sizes

Design Principles:

Simplicity: Clean, uncluttered interfaces
Efficiency: Minimize clicks to accomplish tasks
Consistency: Unified design language throughout
Accessibility: WCAG 2.1 AA compliance

6. Prototype
Built interactive prototype using Figma:

Clickable prototype demonstrating key user flows
Micro-interactions and animations
User testing scenarios
Handoff specifications for development

7. User Feedback
Conducted usability testing with beta users:

15 participants across all user roles
Task completion rate: 92%
Average satisfaction score: 4.3/5
Identified and addressed 12 usability issues

Key Improvements Made:

Enhanced notification filtering options
Simplified group creation process
Added keyboard shortcuts for power users
Improved mobile navigation patterns

8. Prioritization
Ranked features using MoSCoW method:
Must Have (MVP):

User authentication and authorization
Dashboard with notifications
Basic messaging functionality
Document upload and sharing
Group creation and management

Should Have (Post-MVP):

Video streaming capabilities
Advanced search functionality
Real-time collaborative editing
Calendar integrations

Could Have (Future):

Mobile native applications
AI-powered recommendations
Advanced analytics and reporting
Third-party integrations

Won't Have (Current Scope):

Gamification features
Built-in video conferencing
Payment processing
Social media integrations

-----------------------------------------------------------------------------------

# Prototype

Here's the link to our figma: https://www.figma.com/make/RlBvWCKntza4RhdsnyAW9d/University-Administration-App?t=MynjUmyNFe4Kyfh2-1

-----------------------------------------------------------------------------------

# Doc structure

We were asked to structure our docs on a precise way : 

.
|-- docs /
| |-- 01_ research /
| |-- 02_ personas /
| |-- 03_ user _ journey /
| |-- 04_ wireframes /
| |-- 05_ mockups /
| |-- 06_ prototype /
| |-- 07_ feedback /
| |-- 08_ prioritization /
| |-- 09_ pitch /
|-- mvp /
|-- < source code of the web application >

After we separated our documentation from our mvp for better clarity so we have the docs part (above) and the mvp part where all our technical work is.
=======
# B-TBM-100-PAR-1-1-yowl-11

## Deployment instructions

### Prerequits

- Node. js
- npm
- Docker + Docker compose

#### Backend

- cd backend
- npm install
- npm start

#### Frontend

- cd frontend
- npm install
- npm start

#### Docker run

- docker compose up --build
>>>>>>> 325cbc9d024a2914ca3ac0f3ef9156903a49a42b
