import {useState} from 'react'
import './App.css'
import Navigation from "./components/Navigation.jsx";
import Body from "./components/Body.jsx";
import {ShmitterContext} from "./utils/context.js";

function App() {
    const [user, setUser] = useState({
        avatar: 'https://gravatar.com/avatar/000?d=monsterid',
        name: 'Monster',
    });

    const changeAvatar = (url) => {
        setUser({...user, avatar: url || user.avatar});
    };

    return (
        <div className={'app'}>
            <ShmitterContext.Provider value={{ user, changeAvatar }}>
                <Navigation/>
                <Body/>
            </ShmitterContext.Provider>
        </div>
    );
}

export default App;
