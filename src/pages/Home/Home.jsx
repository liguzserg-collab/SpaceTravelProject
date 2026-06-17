import styles from "./Home.module.css";

function Home ()
{
	return (
		<section className={styles["home"]}>
			<h1>Space Travel</h1>
			<p>
				Commander, welcome to the evacuation command center. Use the navigation to manage spacecraft,
				build new vessels, and coordinate population transfers between planets.
			</p>
		</section>
	);
}

export default Home;
