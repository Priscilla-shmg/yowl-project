# B-TBM-100-PAR-1-1-yowl-11

# Overview of the project

Overview:
Omunitrix is a scholar-focused social platform which have communication and resource sharing within educational institutions. Built with simplicity and efficiency in mind, it provides a unified workspace where students, teachers, and administrators can collaborate seamlessly.

Key Objectives:

Centralize educational communication and resource management
Reduce time spent navigating between multiple platforms
Provide role-specific functionalities for different user types
Create an intuitive, efficient user experience

Problem Statement:
Based on extensive research with students, teachers, and administrators, we saw that our current educational apps are kinda lackluster:

Fragmented Communication: Users must switch between multiple platforms (email, LMS, messaging apps)
Information Overload: Important notifications and assignments get lost in cluttered interfaces
Inefficient Resource Sharing: Difficulty sharing and organizing educational materials
Lack of Centralization: No single platform that really have all the wanted features
Complex Navigation: Time wasted searching for features and information

Solution:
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

## Deployment instructions

### Prerequits

- Node.js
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

-------------------------------------------------------------------------------------------

# Justification of technical choices


We decided to use HTML CSS JS for our frontend, Node JS for our backend and SQL with a Dockerfile for our database because We were more focus about how our project will look so we decided to do the frontend by using what we're already comfortable with.


Now her's a list of all features and on how they'll be supposed to work (because we were more focus about the design but we still had a clear idea of how it's supposed to work):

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


------------------------------------------------------------------------------------------

Now for the design we wanted to have something simple, easy to use so everyone using our app will not be lost so Omunitrix would be more attractive to becoming users, here's basically the resume of our brainstorming, researchs and why we did it like that:


First of all, we analysed already existing educational plateforms and made a list of what is missing and afetr some feedback we had some informations: a good amount of users find those plateforms too confusing and lackluster, they rather have a simple designed app to quickly see their assignements, appointements etc... 

So we made our ui/ux simple and then made personas and user journey mapping by using all of our three different profile to predict how it will go. 

We also wanted to add a fun feature (Study roulette which is basically a roulette which will decide what subject you will work on if you have no idea) but because of lack of time and not necessary we abandonned the idea. Same for the dark mode.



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
