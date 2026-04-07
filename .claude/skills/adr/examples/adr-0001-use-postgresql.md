# ADR-0001: Use PostgreSQL as Primary Database

## Status

Accepted

## Context

We need a reliable relational database with strong ACID guarantees.

## Decision

Use PostgreSQL 16 as the primary data store.

## Consequences

+ ACID compliance, rich query language, excellent ecosystem
- Operational complexity vs managed NoSQL
