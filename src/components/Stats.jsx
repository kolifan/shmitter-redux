import Avatar from "./Avatar.jsx";
import {useContext} from "react";
import {ShmitterContext} from "../utils/context.js";
import Followers from "./Followers.jsx";
import Following from "./Following.jsx";

const Stats = () => {
    const {user} = useContext(ShmitterContext);
    return (
        <div className={'user-stats'}>
            <div>
                <Avatar size="small" />
                {user?.name}
            </div>
            <div>
                <Followers />
                <Following />
            </div>
        </div>
    )
}

export default Stats;