import {createSlice} from '@reduxjs/toolkit';

export interface NavItem {
    label: string;
    path: string;
}

export interface UiState {
    navItems: NavItem[];
}

const initialState: UiState = {
    navItems: [
        {label: 'Home', path: '/'},
        {label: 'About', path: '/about/company'},
        {label: 'Services', path: '/services'},
        {label: 'Contact', path: '/contact'},
    ],
};

export const uiSlice = createSlice({
    name: 'ui',
    initialState,
    reducers: {
        clearNavItems: (state) => {
            state.navItems = []
        },
    },
});

export const {
    clearNavItems,
} = uiSlice.actions;

export default uiSlice.reducer;
