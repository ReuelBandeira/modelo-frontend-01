import { StudyValidationPage } from '@/pages/StudyValidation';
import {
  createBrowserRouter,
  Navigate,
  RouteObject,
  RouterProvider,
  useRoutes,
} from 'react-router-dom';
import { DataCollectionPage } from './pages/DataCollection';

import { AuthGuard } from '@/guards/AuthGuard';
import { RouteGuard } from '@/guards/RouteGuard';
import { CollectionsPage } from '@/pages/Collections';
import { CreateWorkInstructionPage } from '@/pages/WorkInstructions/create';
import { EditWorkInstructionPage } from '@/pages/WorkInstructions/edit';
import { WorkInstructionRegistersPage } from '@/pages/WorkInstructions/list';
import { WorkInstructionViewPage } from '@/pages/WorkInstructions/view';
import ErrorFallback from './components/UI/ErrorFallback';
import { TimesMovementsLayout } from './layouts';
import { CollectDelayPage } from './pages/CollectDelay';
import { CronoanalysisPage } from './pages/Cronoanalysis';
import ModalCreateRequestsPage from './pages/Cronoanalysis/create';
import { DashboardPage } from './pages/Dashboard';
import { PendencysPage } from './pages/Pendencys';
import { ReportsPage } from './pages/Reports';
import { RequestsPage } from './pages/Requests';
import { EditRequestPage } from './pages/Cronoanalysis/edit';
import { ViewRequestPage } from './pages/Cronoanalysis/view';
import { AvNavListPage } from './pages/AvNav/list';
import { AvNavAnalysisPage } from './pages/AvNav/analysis';
import { AvNavPendecysList } from './features/AvNav/pendencys';
import { AvNavAnalysisViewPage } from './pages/AvNav/view';
import { AvNavAnalysisAccompanyPage } from './pages/AvNav/accompany';
import { AvNavAnalysisPerformPage } from './pages/AvNav/perform';
import { RecollectionCreatePage } from './pages/Recollection/create';
import { RecollectionCreateFromPost } from './features/Recollection/createFromPost';

const isStandalone = window.location.port === process.env.VITE_CRONO_PORT;

function StandaloneRouter({ routes }: { routes: RouteObject[] }) {
  return <RouterProvider router={createBrowserRouter(routes)} />;
}

function IntegratedRouter({ routes }: { routes: RouteObject[] }) {
  return useRoutes(routes);
}

export function CronoanalysisRoutes() {
  const routes: RouteObject[] = [
    {
      path: '/',
      element: (
        <AuthGuard role="core:chronoanalysis">
          <TimesMovementsLayout />
        </AuthGuard>
      ),
      errorElement: <ErrorFallback />,
      children: [
        // {
        //   index: true,
        //   element: <Navigate to="/cronoanalysis/list" replace />,
        // },
        {
          path: '',
          element: isStandalone ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <Navigate to="/timeAndMotion/dashboard" replace />
          ),
        },
        {
          path: 'cronoanalysis/list',
          element: (
            <RouteGuard role="chronoanalysis:index">
              <CronoanalysisPage />
            </RouteGuard>
          ),
        },
        {
          path: 'cronoanalysis/list',
          element: isStandalone ? (
            <Navigate to="/cronoanalysis/list" replace />
          ) : (
            <Navigate to="/timeAndMotion/cronoanalysis/list" replace />
          ),
        },
        {
          path: 'cronoanalysis/create',
          element: (
            <RouteGuard role="chronoanalysis:create">
              <ModalCreateRequestsPage />
            </RouteGuard>
          ),
        },
        {
          path: 'cronoanalysis/pendencys',
          element: (
            <RouteGuard role="chronoanalysis:index-mypending">
              <PendencysPage />
            </RouteGuard>
          ),
        },
        {
          path: 'cronoanalysis/view/:cronId',
          element: (
            <RouteGuard role="chronoanalysis:view">
              <ViewRequestPage />
            </RouteGuard>
          ),
        },
        {
          path: 'cronoanalysis/edit/:cronId',
          element: (
            <RouteGuard role="chronoanalysis:update">
              <EditRequestPage />
            </RouteGuard>
          ),
        },
        {
          path: 'cronoanalysis/data-collection/:cronId',
          element: (
            <RouteGuard role="chronoanalysis:collection">
              <DataCollectionPage />
            </RouteGuard>
          ),
        },
        {
          path: 'cronoanalysis/study-validation/:cronId/:mode',
          element: (
            <RouteGuard role="chronoanalysis:view">
              <StudyValidationPage />
            </RouteGuard>
          ),
        },
        {
          path: 'cronoanalysis/collect-delay/:cronId',
          element: (
            <RouteGuard role="chronoanalysis:view">
              <CollectDelayPage />
            </RouteGuard>
          ),
        },
        {
          path: 'work-instruction',
          element: (
            <RouteGuard role="workinstruction:index">
              <WorkInstructionRegistersPage />
            </RouteGuard>
          ),
        },
        {
          path: 'work-instruction/create/:cronId/:duplicate',
          element: (
            <RouteGuard role="workinstruction:create">
              <CreateWorkInstructionPage />
            </RouteGuard>
          ),
        },
        {
          path: 'work-instruction/edit/:cronId',
          element: (
            <RouteGuard role="workinstruction:update">
              <EditWorkInstructionPage />
            </RouteGuard>
          ),
        },
        {
          path: 'work-instruction/view/:cronId',
          element: (
            <RouteGuard role="workinstruction:view">
              <WorkInstructionViewPage />
            </RouteGuard>
          ),
        },

        {
          path: 'reports',
          element: (
            <RouteGuard role="chronoanalysis:report">
              <ReportsPage />
            </RouteGuard>
          ),
        },
        {
          path: 'dashboard',
          element: (
            <RouteGuard role="chronoanalysis:dashboard">
              <DashboardPage />
            </RouteGuard>
          ),
        },
        // Aparentemente não precisamos mais de /collections e /requests
        {
          path: '/collections',
          element: (
            <RouteGuard role="crono-analysis:not">
              <CollectionsPage />
            </RouteGuard>
          ),
        },
        {
          path: '/requests',
          element: (
            <RouteGuard role="crono-analysis:not">
              <RequestsPage />
            </RouteGuard>
          ),
        },
        {
          path: '/avnav',
          element: (
            <RouteGuard role="chronoanalysis:approve">
              <AvNavListPage />
            </RouteGuard>
          ),
        },
        {
          path: '/avnav/analysis',
          element: (
            <RouteGuard role="chronoanalysis:approve">
              <AvNavAnalysisPage />
            </RouteGuard>
          ),
        },
        {
          path: '/avnav/pendencys',
          element: (
            <RouteGuard role="chronoanalysis:approve">
              <AvNavPendecysList />
            </RouteGuard>
          ),
        },
        {
          path: '/avnav/view',
          element: (
            <RouteGuard role="chronoanalysis:approve">
              <AvNavAnalysisViewPage />
            </RouteGuard>
          ),
        },
        {
          path: '/avnav/accompany',
          element: (
            <RouteGuard role="chronoanalysis:approve">
              <AvNavAnalysisAccompanyPage />
            </RouteGuard>
          ),
        },
        {
          path: '/avnav/perform',
          element: (
            <RouteGuard role="chronoanalysis:approve">
              <AvNavAnalysisPerformPage />
            </RouteGuard>
          ),
        },
        {
          path: '/cronoanalysis/recollection/create',
          element: (
            <RouteGuard role="chronoanalysis:approve">
              <RecollectionCreatePage />
            </RouteGuard>
          ),
        },
        {
          path: '/cronoanalysis/recollection/create-from-post',
          element: (
            <RouteGuard role="chronoanalysis:approve">
              <RecollectionCreateFromPost />
            </RouteGuard>
          ),
        },
      ],
    },
  ];

  if (isStandalone) {
    console.log('if');
    return <StandaloneRouter routes={routes} />;
  } else {
    console.log('else');
    return <IntegratedRouter routes={routes} />;
  }
}
