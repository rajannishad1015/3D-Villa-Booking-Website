import { Component, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback: (errorMsg: string) => ReactNode;
}

interface State {
  hasError: boolean;
  errorMsg: string;
}

export class WebGLErrorBoundary extends Component<Props, State> {
  public override state: State = { hasError: false, errorMsg: '' };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, errorMsg: error.message || 'WebGL rendering error' };
  }

  public override render(): ReactNode {
    if (this.state.hasError) {
      return this.props.fallback(this.state.errorMsg);
    }
    return this.props.children;
  }
}
