import { GitHubBanner, Refine, } from "@refinedev/core";
import { DevtoolsPanel, DevtoolsProvider } from "@refinedev/devtools";
import { RefineKbar, RefineKbarProvider } from "@refinedev/kbar";
import Dashboard from "./pages/Dashboard"
import routerProvider, {
  DocumentTitleHandler,
  UnsavedChangesNotifier,
} from "@refinedev/react-router";
import { BrowserRouter, Outlet, Route, Routes } from "react-router";
import "./App.css";
import { Toaster } from "./components/refine-ui/notification/toaster";
import { useNotificationProvider } from "./components/refine-ui/notification/use-notification-provider";
import { ThemeProvider } from "./components/refine-ui/theme/theme-provider";
import { dataProvider } from "./providers/data";
import { BookOpen, Home} from "lucide-react";
import { Layout } from "./components/refine-ui/layout/layout";
import SubjectsList from "./pages/subjects/list";
import SubjectsCreate  from "./pages/subjects/create";

function App() {
  return (
    <BrowserRouter>
      <RefineKbarProvider>
        <ThemeProvider>
          <DevtoolsProvider>
            <Refine
              dataProvider={dataProvider} // contains all the data to be forwarded & used within the application globally
              notificationProvider={useNotificationProvider()}
              routerProvider={routerProvider}
              options={{
                syncWithLocation: true,
                warnWhenUnsavedChanges: true,
                projectId: "Q7aSr0-T5wapY-TMmmZl",
              }}
              resources={[ 
                  //  contains all the information about the defined routes required, which display the different routes UI (along with name ,icon) 
                {
                  name : 'dashboard',
                  list : '/',
                  meta : {label : 'Home', icon : <Home />}
                },
                {
                  name : 'subjects',
                  list : '/subjects',
                  create : '/subjects/create',
                  meta : {label : 'subjects', icon : <BookOpen/>}
                }
              ]}
            >

              <Routes>
                  <Route
                    element={
                      <Layout>
                        <Outlet/> {/*used to match & render the child route of a parent route as a parent route */}
                      </Layout>
                    }
                  >
                      <Route path="/" element={<Dashboard />} /> {/*Declaration of the route by assigning the file according how it is define in the resources section up above*/}

                      <Route path="Subjects"> {/*a defined path 'Subjects'*/}
                          <Route index element={<SubjectsList/>} /> {/*Inside the subjects path this path will initially load along side with sub-path SubjectsCreate*/}
                          <Route path="create" element={<SubjectsCreate/>} />
                      </Route>
                  </Route>
              </Routes>


              <Toaster />
              <RefineKbar />
              <UnsavedChangesNotifier />
              <DocumentTitleHandler />
            </Refine>
            <DevtoolsPanel />
          </DevtoolsProvider>
        </ThemeProvider>
      </RefineKbarProvider>
    </BrowserRouter>
  );
}

export default App;
