import {useDispatch, useSelector} from 'react-redux';
import {followingMinus, followingPlus} from "../actions/statActions.js";

const Following = () => {
    const following = useSelector(state => state.following);
    const dispatch = useDispatch();

    const handleMouseDown = (e) => {
        if (e.button === 0) {
            dispatch(followingPlus());
        }
        if (e.button === 2) {
            e.preventDefault();
            dispatch(followingMinus());
        }
    };

    return (
        <div
            onMouseDown={handleMouseDown}
            onContextMenu={(e) => e.preventDefault()}>
            <p>Following: {following}</p>
        </div>
    );
};

export default Following;