#!/bin/bash

# Setup script for Sotaman Real Estate Platform
# This script installs all necessary dependencies and sets up the project

echo "🚀 Sotaman Setup Script"
echo "======================="

# Check if running as root
if [ "$EUID" -ne 0 ]; then 
  echo "❌ This script must be run with sudo: sudo ./setup.sh"
  exit 1
fi

echo "📦 Installing system dependencies..."

# Update package manager
pacman -Syu --noconfirm

# Install Node.js and npm
echo "Installing Node.js and npm..."
pacman -S --noconfirm nodejs npm

# Verify installation
if ! command -v node &> /dev/null; then
  echo "❌ Node.js installation failed"
  exit 1
fi

if ! command -v npm &> /dev/null; then
  echo "❌ npm installation failed"
  exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo "✅ npm version: $(npm --version)"

echo ""
echo "📂 Setting up project..."

# Install project dependencies
cd "$(dirname "$0")"
npm install

if [ $? -eq 0 ]; then
  echo "✅ Dependencies installed successfully"
else
  echo "❌ Failed to install dependencies"
  exit 1
fi

echo ""
echo "🎉 Setup completed successfully!"
echo ""
echo "Next steps:"
echo "1. Set up your environment variables: cp .env.example .env.local"
echo "2. Install Docker: sudo pacman -S docker docker-compose"
echo "3. Start PostgreSQL: docker-compose up -d"
echo "4. Initialize the database: npm run prisma:migrate && npm run prisma:seed"
echo "5. Start development: npm run dev"
echo ""
echo "Visit http://localhost:3000 to see the app!"
