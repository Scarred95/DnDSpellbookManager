import React from 'react';
import WelcomeBox from '../components/home/WelcomeBox'
import BookSection from '../components/home/BookSection'
import styles from './Home.module.css'; // <--- Import

function Home(){
    return(
        <div className={styles.container}>
                <WelcomeBox/>

                <BookSection/>
        </div>
    );
}
export default Home;