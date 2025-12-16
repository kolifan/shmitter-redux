import {useDispatch, useSelector} from 'react-redux';
import {statminus, statplus} from "../actions/statActions.js";
const Followers = () => {
    const followers = useSelector(state => state.followers);
    const dispatch = useDispatch();

    const handleMouseDown = (e) => {
        if (e.button === 0) {
            dispatch(statplus());
        }

        if (e.button === 2) {
            e.preventDefault();
            dispatch(statminus());
        }
    };

    return (
        <div
            onMouseDown={handleMouseDown}
            onContextMenu={e => e.preventDefault()}
        >
            <p>Followers: {followers}</p>
        </div>
    )
}

export default Followers;