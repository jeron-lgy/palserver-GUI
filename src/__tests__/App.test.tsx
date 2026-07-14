import '@testing-library/jest-dom';
import { screen } from '@testing-library/react';
import App from '../renderer/App';
import { renderWithProviders } from '../test/test-utils';

jest.mock('../renderer/pages/Home', () => ({
  __esModule: true,
  default: () => <div data-testid="home-page">Home</div>,
}));

jest.mock(
  '../renderer/components/Home/EngineNeedInstall/EngineNeedInstall',
  () => ({
    __esModule: true,
    default: () => <div data-testid="engine-status" />,
  }),
);

jest.mock('../renderer/components/AboutSection/AboutSection', () => ({
  __esModule: true,
  default: () => <div data-testid="about-section" />,
}));

describe('App', () => {
  it('renders the home route with application providers', () => {
    renderWithProviders(<App />);

    expect(screen.getByTestId('home-page')).toBeInTheDocument();
  });
});
