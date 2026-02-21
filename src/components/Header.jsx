import imgpath from '../assets/investment-calculator-logo.png';
export default function Header({myHeader}) {
    return (
        <section id="header">
            <img src = {imgpath} alt = "AppLogo" />
            <h1>{myHeader}</h1>
        </section>
)
}