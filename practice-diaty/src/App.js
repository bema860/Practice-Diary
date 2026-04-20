import React, { useState, useEffect } from 'react';
import logoIcon from './logo.png';
import button from './buttonlang.png';
import chartsImg from './rectangles.png';
import line from './line.png';
import whatsappIcon from './whatsapp.png';
import arrowIcon from './arrow.png';
import video1 from './student.mp4';
import video2 from './students.mp4';
import Login from './Login';
import './App.css';

const translations = {
    ru: {
    title: "Электронный дневник",
    heroTitle: "Электронный дневник по практике",
    heroDesc: "Информационная система для мониторинга учебного процесса. Твой отчет по практике, задания и оценки всегда под рукой: отслеживай баллы, получай задания для диплома и загружай отчеты в пару кликов.",
    loginBtn: "Войти",
    support: "Поддержка",
    authText: "Войдите для просмотра",
    whatsappTip: "Связаться с нами"
    },
    kg: {
    title: "Электрондук күндөлүк",
    heroTitle: "Практика боюнча электрондук күндөлүк",
    heroDesc: "Окуу процессине мониторинг жүргүзүү үчүн маалыматтык тутум. Практика боюнча отчетуң, тапшырмаларың жана бааларың ар дайым жаныңда: упайларыңды байкап, дипломдук иш үчүн тапшырмаларды ал жана отчетторду бир нече чыкылдатуу менен жүктө.",
    loginBtn: "Кирүү",
    support: "Колдоо кызматы",
    authText: "Көрүү үчүн авторизациядан өтүңүз",
    whatsappTip: "Биз менен байланышуу"
    }
    
};

function App({ onGoToLogin }) {
    const [lang, setLang] = useState('ru');
    const t = translations[lang];
    const [currentVideo, setCurrentVideo] = useState(1);
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentVideo((prev) => (prev === 1 ? 2 : 1));
        }, 15000); // 15000 мс = 15 секунд

        return () => clearInterval(interval);
    }, []);

return (
    <div className="App">
        <header className="header">
            <div className="container">
            <div className="logo">
            <img src={logoIcon} alt="Логотип" className="logo-img" />
            <span className="site-title">{t.title}</span>
        </div>
        <div className="lang-switcher">
            <img src={button} alt="Переключение языка" className="lang-icon" />
            <button 
            className={lang === 'ru' ? 'active' : ''} 
            onClick={() => setLang('ru')}
            >RU</button>
            <span> | </span>
            <button 
            className={lang === 'kg' ? 'active' : ''} 
            onClick={() => setLang('kg')}
            >KG</button>
        </div>
        </div>
    </header>

    <main className="hero">
    <div className="hero-bg-rect"></div>
    <div className="container hero-container">
        <div className="hero-content">
            <h1 className="hero-title fade-in">{t.heroTitle}</h1>
            <p className="hero-text fade-in-delay">{t.heroDesc}</p>
        </div>
        <div className="hero-actions-right fade-in-delay-more">
            <img src={arrowIcon} alt="" className="main-arrows-decor" />
            <div className="actions-column">
                <div className="support-group">
                    <span className="support-label">{t.support}</span>
                </div>

                <div className="auth-group">
    <p className="auth-helper-text">{t.authText}</p>
    
    <button 
        className="login-button-main" 
        onClick={onGoToLogin}
        style={{ cursor: 'pointer' }}
    >
        {t.loginBtn}
    </button>
</div>

                <div className="whatsapp-section">
                    <div className="whatsapp-wrapper">
                        <a href="https://wa.me/996705280605" target="_blank" rel="noreferrer">
                            <img src={whatsappIcon} alt="WhatsApp" className="whatsapp-icon" />
                        </a>
                        <div className="whatsapp-tooltip">{t.whatsappTip}</div>
                    </div>
                </div>
            </div>
        </div>
        <div className="hero-decor">
            <img src={chartsImg} alt="Декорации" className="rectangles-img" />
        </div>
    </div>

    <div className="hero-line-bg">
        <img src={line} alt="Фоновая линия" />
    </div>
            </main>
            <div className="video-widget">
                <video 
                    src={video1} 
                    autoPlay muted loop playsInline
                    className={currentVideo === 1 ? 'video-active' : 'video-hidden'} 
                />
                <video 
                    src={video2} 
                    autoPlay muted loop playsInline
                    className={currentVideo === 2 ? 'video-active' : 'video-hidden'} 
                />
            </div>
    <footer className='footer'></footer>
    </div>
);
}


export default App;