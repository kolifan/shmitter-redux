const initialState = {
    followers: 0,
    following: 0,
};

export default function statReducer(state = initialState, action) {
    switch (action.type) {
        case 'STAT_PLUS':
            return {...state, followers: state.followers+1};

        case 'STAT_MINUS':
            return {...state, followers: Math.max(state.followers-1,0)};

        case 'FOLLOWING_PLUS':
            return {...state, following: state.following+1};

        case 'FOLLOWING_MINUS':
            return {...state, following: Math.max(state.following-1,0)};

        default:
            return state;
    }
}