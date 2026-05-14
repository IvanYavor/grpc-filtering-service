# GRPC Filtering Service

## Project Description

This project demonstrates communication between two NestJS microservices using gRPC.

The system consists of:

* Producer Service
* Consumer Service

The Producer service reads user data from a JSON file, filters users where `age > 18`, and exposes the filtered data through a gRPC endpoint.

The Consumer service connects to the Producer via gRPC, requests the filtered users, and logs the result to the console.

---

## Tech Stack

* NestJS
* TypeScript
* gRPC
* Protocol Buffers (proto3)
* Node.js

---

## Project Structure

```txt
grpc-filtering-service/
  apps/
    producer/
    consumer/

  libs/
    proto/
      src/
        users.proto
```

---

## Requirements

Before starting the project, ensure you have:

* Node.js installed
* npm installed
* NestJS CLI installed globally

Install NestJS CLI:

```bash
npm install -g @nestjs/cli
```

---

## Setup

### 1. Clone repository

```bash
git clone <repository-url>
```

### 2. Install dependencies

```bash
npm install
```

---

## Running the Project

### Start Producer Service

Open terminal 1:

```bash
npm run start:producer
```

Expected output:

```txt
Producer gRPC service running on port 50051
```

---

### Start Consumer Service

Open terminal 2:

```bash
npm run start:consumer
```

Expected output:

```txt
Filtered Users: [
  { id: 1, name: 'Alice', age: 25 },
  { id: 3, name: 'Charlie', age: 30 }
]
```

---

## How It Works

1. Consumer connects to Producer via gRPC
2. Consumer calls `GetFilteredUsers`
3. Producer reads `users.json`
4. Producer filters users where `age > 18`
5. Producer returns filtered users
6. Consumer logs the filtered users to the console

---

## Features

* NestJS microservices architecture
* gRPC communication
* Shared proto contract
* JSON file processing
* User filtering logic
* Inter-service communication
