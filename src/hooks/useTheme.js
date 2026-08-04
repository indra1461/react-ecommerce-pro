import { useContext } from "react";
import { themeContext } from "../context/ThemeContext";

const useTheme = () => {
  return useContext(themeContext);
};
export default useTheme;
