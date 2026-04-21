# Contributing to NBA AI Predictor

Thank you for your interest in contributing to the NBA AI Predictor! This guide will help you get started with development and contribution workflows.

## Getting Started

### Prerequisites
- Node.js 22.13.0 or later
- pnpm 10.4.1 or later
- MySQL 8.0 or later (or compatible database)
- Git

### Local Development Setup

1. **Fork and Clone the Repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/nba-ai-predictor.git
   cd nba-ai-predictor
   ```

2. **Install Dependencies**
   ```bash
   pnpm install
   ```

3. **Set Up Environment Variables**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your configuration
   ```

4. **Initialize Database**
   ```bash
   pnpm drizzle-kit generate
   pnpm drizzle-kit migrate
   ```

5. **Start Development Server**
   ```bash
   pnpm dev
   ```

   The application will be available at `http://localhost:3000`

## Development Workflow

### Code Structure

```
client/                    # React frontend
├── src/
│   ├── pages/            # Page components
│   ├── components/       # Reusable UI components
│   ├── contexts/         # React contexts
│   ├── hooks/            # Custom hooks
│   ├── lib/              # Utilities and libraries
│   ├── App.tsx           # Main router
│   └── index.css         # Global styles
server/                    # Express backend
├── routers.ts            # tRPC procedure definitions
├── db.ts                 # Database queries
├── _core/                # Framework internals
└── dataloaders/          # Data integration
drizzle/                   # Database schema
├── schema.ts             # Table definitions
└── migrations/           # SQL migrations
```

### Creating a New Feature

1. **Update Database Schema** (if needed)
   ```typescript
   // drizzle/schema.ts
   export const myFeature = mysqlTable('my_feature', {
     id: int('id').autoincrement().primaryKey(),
     // ... columns
   });
   ```

2. **Generate Migration**
   ```bash
   pnpm drizzle-kit generate
   ```

3. **Create Database Queries**
   ```typescript
   // server/db.ts
   export async function getMyFeatureData() {
     const db = await getDb();
     return db.select().from(myFeature);
   }
   ```

4. **Add tRPC Procedures**
   ```typescript
   // server/routers.ts
   myFeature: router({
     list: protectedProcedure.query(async ({ ctx }) => {
       return db.getMyFeatureData();
     }),
     create: protectedProcedure
       .input(z.object({ name: z.string() }))
       .mutation(async ({ input }) => {
         // Create logic
       })
   })
   ```

5. **Build Frontend Component**
   ```typescript
   // client/src/pages/MyFeature.tsx
   export default function MyFeature() {
     const { data } = trpc.myFeature.list.useQuery();
     // Component logic
   }
   ```

6. **Add Route**
   ```typescript
   // client/src/App.tsx
   <Route path="/my-feature" component={MyFeature} />
   ```

7. **Write Tests**
   ```typescript
   // server/myFeature.test.ts
   describe('myFeature', () => {
     it('should fetch data', async () => {
       // Test implementation
     });
   });
   ```

## Testing

### Unit Tests

```bash
# Run all tests
pnpm test

# Run specific test file
pnpm test server/myFeature.test.ts

# Watch mode
pnpm test --watch
```

### Test Structure

```typescript
import { describe, it, expect } from 'vitest';

describe('Feature Name', () => {
  it('should do something', async () => {
    const result = await functionToTest();
    expect(result).toBe(expectedValue);
  });
});
```

### Integration Testing

For testing tRPC procedures:

```typescript
import { appRouter } from '../routers';

describe('tRPC Procedures', () => {
  it('should fetch games', async () => {
    const caller = appRouter.createCaller({ user: null });
    const games = await caller.games.upcoming({ limit: 10 });
    expect(games).toBeArray();
  });
});
```

## Code Style

### TypeScript

- Use strict mode: `"strict": true` in tsconfig.json
- Avoid `any` types; use proper typing
- Export types alongside implementations

### React

- Use functional components with hooks
- Keep components focused and reusable
- Use TypeScript for prop types

### Styling

- Use Tailwind CSS utilities
- Follow the design system in `client/src/index.css`
- Maintain consistent spacing and colors

### Naming Conventions

- **Files**: kebab-case (e.g., `my-component.tsx`)
- **Components**: PascalCase (e.g., `MyComponent`)
- **Functions/Variables**: camelCase (e.g., `myFunction`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `MY_CONSTANT`)

## Commit Guidelines

### Commit Message Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types:**
- `feat` - New feature
- `fix` - Bug fix
- `docs` - Documentation
- `style` - Code style changes
- `refactor` - Code refactoring
- `test` - Test additions/changes
- `chore` - Build, dependencies, etc.

**Examples:**
```
feat(predictions): add three-layer probability display
fix(auth): resolve OAuth callback redirect issue
docs(deployment): add Manus platform setup guide
```

## Pull Request Process

1. **Create a Feature Branch**
   ```bash
   git checkout -b feat/my-feature
   ```

2. **Make Your Changes**
   - Write clean, well-documented code
   - Add tests for new functionality
   - Update documentation as needed

3. **Run Quality Checks**
   ```bash
   pnpm check      # TypeScript
   pnpm test       # Tests
   pnpm format     # Code formatting
   ```

4. **Commit and Push**
   ```bash
   git add .
   git commit -m "feat(scope): description"
   git push origin feat/my-feature
   ```

5. **Open a Pull Request**
   - Provide a clear description of changes
   - Reference related issues
   - Include screenshots for UI changes
   - Ensure CI/CD checks pass

6. **Code Review**
   - Respond to reviewer feedback
   - Make requested changes
   - Request re-review when ready

## Documentation

### Code Comments

Use comments for complex logic:

```typescript
// Explain WHY, not WHAT
// Calculate rolling average over 10-game window
// to smooth out noise in team performance
const rollingAvg = calculateRollingAverage(stats, 10);
```

### README Updates

Update README.md when:
- Adding new features
- Changing architecture
- Updating dependencies
- Modifying API endpoints

### Architecture Decisions

Document significant decisions in ADRs (Architecture Decision Records):

```markdown
# ADR-001: Three-Layer Probability Display

## Context
We need to compare multiple probability sources...

## Decision
Display sportsbook, Polymarket, and ML predictions side-by-side...

## Consequences
- Increased UI complexity
- Better user insight into model divergence
```

## Performance Optimization

### Database

- Use indexes for frequently queried columns
- Implement pagination for large datasets
- Cache results when appropriate

### Frontend

- Lazy-load routes and components
- Optimize images and assets
- Use React Query for efficient data fetching

### Backend

- Implement caching strategies
- Use database connection pooling
- Monitor and optimize slow queries

## Security Considerations

### Authentication

- Always use `protectedProcedure` for sensitive operations
- Validate user permissions in procedures
- Never expose sensitive data to unauthenticated users

### Data Validation

- Use Zod for input validation
- Sanitize user inputs
- Validate API responses

### Environment Variables

- Never commit `.env` files
- Use `.env.example` for documentation
- Rotate secrets regularly

## Reporting Issues

### Bug Reports

Include:
- Clear description of the issue
- Steps to reproduce
- Expected vs actual behavior
- Screenshots if applicable
- Environment details (OS, browser, Node version)

### Feature Requests

Include:
- Clear use case
- Proposed implementation approach
- Potential impact on existing features
- Examples or mockups

## Community

- Be respectful and inclusive
- Help other contributors
- Share knowledge and best practices
- Celebrate contributions

## Resources

- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [React Documentation](https://react.dev/)
- [tRPC Documentation](https://trpc.io/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Drizzle ORM](https://orm.drizzle.team/)

## Questions?

- Open an issue for questions
- Check existing issues and discussions
- Join our community discussions

Thank you for contributing to NBA AI Predictor! 🎉
