function Footer(){

const year = new Date().getFullYear()

return(

<footer className="footer">

<div className="container footer-container">

<p>
© {year} Soumyakanta Sahoo
</p>

<p className="footer-note">
Built with React • Vite • GitHub Pages
</p>

<p className="footer-note">
<a
href="https://github.com/Soumyakanta-Sahoo"
target="_blank"
rel="noreferrer"
>
View GitHub
</a>
</p>

</div>

</footer>

)

}

export default Footer