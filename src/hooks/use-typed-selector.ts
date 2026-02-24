import { useSelector, TypedUseSelectorHook } from 'react-redux';
import { RootState } from '../store';

type AppState = {
  cells: NonNullable<RootState['cells']>;
  bundles: NonNullable<RootState['bundles']>;
};

export const useTypedSelector: TypedUseSelectorHook<AppState> = useSelector;
