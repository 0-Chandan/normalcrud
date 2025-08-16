import React from "react";
import StackNavigation from "./navigation/StackNavigation";
import { NavigationContainer } from "@react-navigation/native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Provider } from "react-redux";
import { store ,persistor} from "./redux/Store";
import { PersistGate } from "redux-persist/integration/react";

const App = () => {
    return (
        <SafeAreaProvider>
    
        <NavigationContainer>
             <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
            <StackNavigation />
        </PersistGate>
        </Provider>
        </NavigationContainer>

        </SafeAreaProvider>
    );
}

export default App;