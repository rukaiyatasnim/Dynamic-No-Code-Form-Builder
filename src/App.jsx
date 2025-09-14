import React from 'react';
import DynamicForm from './Components/DynamicForm';
import { Toaster } from "react-hot-toast";


const App = () => {
    return (
        <div>
            <DynamicForm></DynamicForm>
            <Toaster position="top-right" reverseOrder={false} />
        </div>
    );
};

export default App;