---
id: "post-cafelatte"
title: "CafeLatte: Relearning the Fundamentals with a .NET API"
date: "2026-12-21"
excerpt: "A small coffee shop management API is my starting point for practicing clean code, SOLID principles, problem-solving and the fundamentals of software engineering."
category: "Software Engineering"
tags: ["C#", ".NET", "Clean Architecture", "SOLID", "Testing"]
featured: true
---

After years of building enterprise software, I wanted a small project that would let me concentrate on the fundamentals without the distractions of a large production system. That's the idea behind **CafeLatte**, a REST API for managing coffee shops.

The domain is intentionally simple. A coffee shop has a name, operating hours, an address and a rating. The API supports creating, retrieving, updating and deleting shops, along with querying shops by criteria such as whether they're open or how highly they're rated. That gives me enough real behavior to practice software design without spending all my time working out complicated business requirements.

## Clean architecture, applied deliberately

CafeLatte is written in C# using ASP.NET Core on .NET 9, with Entity Framework Core and SQLite for persistence. The solution separates its responsibilities into four projects:

- **Domain:** entities and business rules, such as determining whether a shop is open.
- **Application:** use cases and the orchestration of application behavior.
- **Infrastructure:** the database, repository implementations and persistence concerns.
- **API:** HTTP endpoints, request validation and responses.

There's also a separate test project using xUnit. The API configuration includes dependency injection, MediatR, AutoMapper, FluentValidation and Swagger.

The goal isn't to add a pattern for its own sake. It's to explore how good boundaries, meaningful names, focused methods and clear dependencies make software easier to understand and change.

For instance, the domain shouldn't need to understand HTTP requests or how Entity Framework stores a row. Keeping those details outside the business logic makes it easier to reason about the behavior and test it independently. That's one practical application of the SOLID principles, especially single responsibility and dependency inversion.

## A small bug with a useful lesson

One of the things I recently worked through was the DELETE endpoint. It was expecting its input from the request body even though the identifier belonged in the URL. I changed the binding from `[FromBody]` to `[FromRoute]` to better match the endpoint's contract.

That might seem like a tiny fix, but it's a good reminder of why understanding the fundamentals matters. Before introducing another abstraction or debugging the database, it's worth asking a more basic question: **how does this value actually reach my code?**

A useful follow-up would be a regression test that creates a disposable shop, deletes it using only its route identifier, and confirms it can no longer be retrieved. The test should exercise the HTTP endpoint so it catches binding problems as well as application-level behavior.

## Where I want to take the project

I'm treating CafeLatte as a learning platform rather than a production-ready product. With a working domain to build on, there are plenty of small exercises I can explore:

- Practice collections, dictionaries and sets by indexing, searching or grouping coffee shops.
- Compare approaches to sorting and filtering, including their time and space complexity.
- Work through edge cases in operating hours, especially shops that close after midnight.
- Add unit and integration tests demonstrating the behavior I expect.
- Refactor where it makes the code clearer, while removing abstractions that don't earn their place.

My aim is to understand the code well enough to explain why each design choice exists, not simply to get an application running. CafeLatte is a starting point for that ongoing practice.

The source code is available on [GitHub](https://github.com/stephenjacobsio/caffe-latte).
