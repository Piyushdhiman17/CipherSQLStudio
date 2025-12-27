#!/bin/bash

echo "=================================="
echo "CipherSQLStudio Setup Script"
echo "=================================="
echo ""

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Check if Node.js is installed
if ! command -v node &> /dev/null
then
    echo -e "${RED}✗ Node.js is not installed. Please install Node.js first.${NC}"
    exit 1
fi

echo -e "${GREEN}✓ Node.js is installed ($(node --version))${NC}"

# Check if npm is installed
if ! command -v npm &> /dev/null
then
    echo -e "${RED}✗ npm is not installed. Please install npm first.${NC}"
    exit 1
fi

echo -e "${GREEN}✓ npm is installed ($(npm --version))${NC}"
echo ""

# Backend Setup
echo -e "${YELLOW}Setting up Backend...${NC}"
cd backend

if [ ! -f ".env" ]; then
    echo "Creating .env file from .env.example..."
    cp .env.example .env
    echo -e "${YELLOW}⚠ Please edit backend/.env with your database credentials${NC}"
else
    echo -e "${GREEN}✓ .env file already exists${NC}"
fi

echo "Installing backend dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ Backend dependencies installed successfully${NC}"
else
    echo -e "${RED}✗ Failed to install backend dependencies${NC}"
    exit 1
fi

cd ..
echo ""

# Frontend Setup
echo -e "${YELLOW}Setting up Frontend...${NC}"
cd frontend

if [ ! -f ".env" ]; then
    echo "Creating .env file from .env.example..."
    cp .env.example .env
    echo -e "${GREEN}✓ Frontend .env file created${NC}"
else
    echo -e "${GREEN}✓ .env file already exists${NC}"
fi

echo "Installing frontend dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ Frontend dependencies installed successfully${NC}"
else
    echo -e "${RED}✗ Failed to install frontend dependencies${NC}"
    exit 1
fi

cd ..
echo ""

echo "=================================="
echo -e "${GREEN}✓ Setup completed successfully!${NC}"
echo "=================================="
echo ""
echo "Next steps:"
echo "1. Configure your database credentials in backend/.env"
echo "2. Create PostgreSQL database: createdb sqlsandbox"
echo "3. Seed sample data: cd backend && node seed/seedAssignments.js"
echo "4. Start backend: cd backend && npm run dev"
echo "5. Start frontend (in new terminal): cd frontend && npm start"
echo ""
echo "Happy coding! 🚀"
