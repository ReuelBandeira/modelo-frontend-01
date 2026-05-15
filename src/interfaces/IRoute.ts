export interface IRoute {
  path: string;
  icon: JSX.Element;
  element: JSX.Element;
  title: string;
  hasErrorBoundary: boolean;
  id: string;
  mustRender: boolean;
}
