// @vitest-environment jsdom
import React from 'react';
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App.jsx';
import { PortalProvider } from './context/PortalContext.jsx';

afterEach(() => {
  cleanup();
  localStorage.clear();
});

function renderRoute(path) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <PortalProvider>
        <App />
      </PortalProvider>
    </MemoryRouter>
  );
}

describe('RMS CEO Web Administration Portal (Mark Mohsen)', () => {
  it('renders CEO Executive Dashboard KPIs and Dining Branch Registry', () => {
    renderRoute('/dashboard');
    expect(screen.getByRole('heading', { name: 'CEO Executive Dashboard' })).toBeTruthy();
    expect(screen.getByText('Downtown Flagship')).toBeTruthy();
    expect(screen.getAllByText('Stock-Only').length).toBeGreaterThan(0);
  });

  it('authenticates executive credentials on Sign-In screen and blocks short passwords', async () => {
    renderRoute('/sign-in');
    expect(screen.getByRole('heading', { name: 'CEO Administration Portal' })).toBeTruthy();
    fireEvent.change(screen.getByLabelText(/Master Enterprise Credential/i), { target: { value: '123' } });
    fireEvent.click(screen.getByRole('button', { name: /Sign In to Executive Portal/i }));
    expect(await screen.findByRole('alert')).toBeTruthy();
  });

  it('provisions a new dining branch with attendance settings', () => {
    renderRoute('/branches/create');
    fireEvent.change(screen.getByLabelText(/Branch Name/i), { target: { value: 'Harbor West Outlet' } });
    fireEvent.change(screen.getByLabelText(/Code \/ Identifier/i), { target: { value: 'BR-0999' } });
    fireEvent.change(screen.getByLabelText(/Physical Location/i), { target: { value: '900 West St, NY' } });
    fireEvent.click(screen.getByRole('button', { name: /Provision Dining Branch/i }));
    expect(screen.getByText(/Branch Provisioned Successfully: Harbor West Outlet/i)).toBeTruthy();
  });

  it('manages Central Kitchen Stock-Only parameters', () => {
    renderRoute('/central-kitchen');
    expect(screen.getByRole('heading', { name: 'Central Kitchen Administration' })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Save Central Kitchen Settings/i }));
    expect(screen.getByText(/Central Kitchen operational parameters updated successfully/i)).toBeTruthy();
  });

  it('provisions and disables system accounts via confirmation modal', () => {
    renderRoute('/accounts/ACC-9002');
    expect(screen.getByRole('heading', { name: 'Elena Rostova' })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Disable Account/i }));
    expect(screen.getByRole('dialog')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Confirm Status Change/i }));
    expect(screen.getByText(/System account status changed to Disabled/i)).toBeTruthy();
  });
});
