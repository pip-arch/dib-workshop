# Contributing to Deep AI Researcher

Thank you for considering contributing to the Deep AI Researcher project! This document outlines the process for contributing and the standards we expect.

## Git Workflow

1. **Fork the repository** (if you're an external contributor)
2. **Clone your fork or the main repository**:
   ```bash
   git clone https://github.com/yourusername/deep-ai-researcher.git
   ```
3. **Create a feature branch**:
   ```bash
   git checkout -b feature/your-feature-name
   ```
4. **Make your changes** and commit them with clear, concise commit messages
5. **Push your branch** to your fork or the repository:
   ```bash
   git push origin feature/your-feature-name
   ```
6. **Create a Pull Request** with a clear description of the changes

## Development Setup

See the README.md file for instructions on setting up the development environment.

## Coding Standards

### Python (Backend)
- Follow [PEP 8](https://www.python.org/dev/peps/pep-0008/) style guidelines
- Use type hints for function parameters and return values
- Write docstrings for functions and classes
- Organize imports: standard library, third-party, local
- Use meaningful variable and function names

### TypeScript/JavaScript (Frontend)
- Follow the [Airbnb JavaScript Style Guide](https://github.com/airbnb/javascript)
- Use functional components with hooks for React
- Use TypeScript interfaces for props and state
- Keep components small and focused on a single responsibility
- Use proper naming conventions (PascalCase for components, camelCase for variables/functions)

## Testing

- Write unit tests for new functionality
- Ensure all tests pass before submitting a PR:
  ```bash
  # For backend
  pytest
  
  # For frontend
  cd src/ui && npm test
  ```

## Documentation

- Update the README.md file with any new features or changes
- Document public APIs and complex logic
- Update the Memory Bank files for significant changes

## Pull Request Guidelines

- Fill in the required PR template
- Include screenshots or GIFs for UI changes
- Reference any related issues
- Make sure CI tests pass
- Wait for code review before merging

## Code of Conduct

Please follow our code of conduct in all your interactions with the project.

- Be respectful and inclusive
- Consider different perspectives
- Be constructive in feedback
- Focus on what is best for the community

## License

By contributing, you agree that your contributions will be licensed under the project's MIT License. 