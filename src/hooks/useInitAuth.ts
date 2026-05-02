import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { getMe } from "../services/authService";
import { setUser, clearUser } from "../store/authSlice";

export const useInitAuth = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const init = async () => {
      try {
        const user = await getMe(); // only here
        dispatch(setUser(user));
      } catch {
        dispatch(clearUser());
      }
    };

    init();
  }, [dispatch]);
};
