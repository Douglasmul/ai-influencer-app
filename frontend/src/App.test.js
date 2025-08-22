import { render, screen } from '@testing-library/react';
import App from './App';

test('renders AI Influencer App title', () => {
  render(<App />);
  const titleElement = screen.getByText(/AI Influencer App/i);
  expect(titleElement).toBeInTheDocument();
});

test('renders app description', () => {
  render(<App />);
  const descriptionElement = screen.getByText(/Create virtual influencer personas and generate realistic content using AI/i);
  expect(descriptionElement).toBeInTheDocument();
});

test('renders features list', () => {
  render(<App />);
  const featuresElement = screen.getByText(/Features Coming Soon:/i);
  expect(featuresElement).toBeInTheDocument();
  
  const profileCreationElement = screen.getByText(/Virtual influencer profile creation/i);
  expect(profileCreationElement).toBeInTheDocument();
});
