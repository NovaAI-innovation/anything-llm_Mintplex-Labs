# Contributing to AnythingLLM Deployment

Thank you for your interest in contributing to the AnythingLLM Deployment project! This document provides guidelines and information for contributors.

## 🎯 Project Goals

This project aims to provide:
- Production-ready Docker configurations for AnythingLLM
- Seamless Hugging Face Spaces deployment
- Comprehensive documentation and examples
- Community-driven improvements and best practices

## 🚀 Getting Started

### Prerequisites

- Docker and Docker Compose
- Node.js 18+ (for local development)
- Git
- Basic understanding of containerization

### Development Setup

1. **Fork and clone the repository**
   ```bash
   git clone https://github.com/your-username/anythingllm-deployment.git
   cd anythingllm-deployment
   ```

2. **Set up environment**
   ```bash
   cp env.example .env
   # Edit .env with your configurations
   ```

3. **Start development environment**
   ```bash
   docker-compose up -d
   ```

4. **Test your changes**
   ```bash
   npm run health
   docker-compose logs -f
   ```

## 📝 How to Contribute

### Reporting Issues

Before creating an issue, please:
- Check existing issues to avoid duplicates
- Use the issue templates when available
- Provide detailed information including:
  - Operating system and version
  - Docker version
  - Steps to reproduce
  - Expected vs actual behavior
  - Relevant logs or screenshots

### Suggesting Features

Feature requests are welcome! Please:
- Use the feature request template
- Explain the use case and benefits
- Consider implementation complexity
- Be open to discussion and feedback

### Code Contributions

1. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes**
   - Follow existing code style
   - Add tests if applicable
   - Update documentation
   - Test thoroughly

3. **Commit your changes**
   ```bash
   git add .
   git commit -m "feat: add your feature description"
   ```
   
   Use conventional commits:
   - `feat:` for new features
   - `fix:` for bug fixes
   - `docs:` for documentation changes
   - `refactor:` for code refactoring
   - `test:` for test additions/changes
   - `chore:` for maintenance tasks

4. **Push and create a pull request**
   ```bash
   git push origin feature/your-feature-name
   ```

## 🏗️ Development Guidelines

### Code Style

- Use consistent indentation (2 spaces)
- Follow JavaScript/Node.js best practices
- Use meaningful variable and function names
- Add comments for complex logic
- Keep functions small and focused

### Docker Best Practices

- Use multi-stage builds when appropriate
- Minimize image layers
- Use specific base image tags
- Follow security best practices
- Include health checks
- Optimize for caching

### Documentation

- Update README.md for user-facing changes
- Add inline comments for complex code
- Include examples in documentation
- Keep documentation up-to-date
- Use clear and concise language

### Testing

- Test Docker builds locally
- Verify Hugging Face Spaces compatibility
- Test different configurations
- Include integration tests when possible
- Document test procedures

## 🔍 Pull Request Process

1. **Before submitting:**
   - Ensure all tests pass
   - Update documentation
   - Rebase on latest main branch
   - Check for merge conflicts

2. **Pull request requirements:**
   - Clear title and description
   - Reference related issues
   - Include testing instructions
   - Add screenshots if applicable

3. **Review process:**
   - Maintainers will review within 48-72 hours
   - Address feedback promptly
   - Be open to suggestions
   - Maintain professional communication

## 📚 Resources

### Documentation
- [AnythingLLM Official Docs](https://docs.anythingllm.com/)
- [Docker Best Practices](https://docs.docker.com/develop/best-practices/)
- [Hugging Face Spaces Docs](https://huggingface.co/docs/hub/spaces)

### Community
- [AnythingLLM GitHub](https://github.com/Mintplex-Labs/anything-llm)
- [Hugging Face Community](https://huggingface.co/join/discord)
- [Docker Community](https://www.docker.com/community/)

## 🏷️ Issue Labels

- `bug` - Something isn't working
- `enhancement` - New feature or improvement
- `documentation` - Documentation improvements
- `good first issue` - Good for newcomers
- `help wanted` - Extra attention needed
- `question` - Further information requested
- `wontfix` - This will not be worked on
- `duplicate` - This issue already exists

## 🎉 Recognition

Contributors will be recognized in:
- README.md contributors section
- Release notes for significant contributions
- Special mentions for exceptional contributions

## 📄 License

By contributing, you agree that your contributions will be licensed under the same license as the project (MIT License).

## 🤝 Code of Conduct

Please be respectful and professional in all interactions. We aim to create a welcoming environment for all contributors regardless of background, experience level, or identity.

### Expected Behavior
- Use welcoming and inclusive language
- Be respectful of differing viewpoints
- Accept constructive criticism gracefully
- Focus on what's best for the community
- Show empathy towards others

### Unacceptable Behavior
- Harassment or discriminatory language
- Personal attacks or trolling
- Spam or off-topic discussions
- Sharing private information without consent

## ❓ Questions?

If you have questions about contributing:
- Open a discussion on GitHub
- Check existing documentation
- Reach out to maintainers
- Join community channels

Thank you for contributing to AnythingLLM Deployment! 🚀
