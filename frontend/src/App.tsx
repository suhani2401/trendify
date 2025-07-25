import { persistor } from "./redux/store";
import { PersistGate } from "redux-persist/integration/react";
import Providers from "./redux/Provider";
import Router from "./Router";
import { ToastContainer } from "react-toastify";

function App() {
  return (
    <>
      <ToastContainer />
      <Providers>
        <PersistGate loading={null} persistor={persistor}>
          <Router />
        </PersistGate>
      </Providers>
    </>
  );
}

export default App;
