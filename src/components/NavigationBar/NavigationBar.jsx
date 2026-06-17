import {NavLink} from "react-router-dom";

import styles from "./NavigationBar.module.css";

function NavigationBar ()
{
	return (
		<nav className={styles["nav"]}>
			<NavLink to="/" end>
				Home
			</NavLink>
			<NavLink to="/spacecrafts">
				Spacecrafts
			</NavLink>
			<NavLink to="/planets">
				Planets
			</NavLink>
		</nav>
	);
}

export default NavigationBar;
