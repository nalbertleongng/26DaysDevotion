import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from './App';

describe('App Component', () => {
    it('renders without crashing', () => {
        // Since App contains QueryClientProvider and Router, 
        // we just want to see if it renders at all.
        render(<App />);
    });
});
