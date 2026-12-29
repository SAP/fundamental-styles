import './IntroductionPage.scss';
import Community from '../Community';
import Footer from '../Footer';

export const IntroductionPage = ({children}) => {
    return (
        <>
            <div className="fd-introduction">
                {children}
            </div>
            <Community/>
            <Footer/>
        </>
    );
};
