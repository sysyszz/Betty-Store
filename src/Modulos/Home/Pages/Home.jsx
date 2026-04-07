import GoogleSheetIntegration from '../Components/GoogleSheetIntegration';

const Home = () => {
    return (
        <div className="home">
            <section className="hero-section">
                <div className="hero-content">
                    <span className="eyebrow">Productos Orgánicos</span>
                    <h1 className="hero-heading">Tu Tienda de Productos Naturales</h1>
                    <p className="hero-description">
                        Descubre nuestra selección premium de productos orgánicos y sostenibles.
                        Ofrecemos alimentos frescos, suplementos naturales y artículos eco-friendly
                        para un estilo de vida saludable y respetuoso con el medio ambiente.
                    </p>
                    <div className="betty-info">
                        <p>
                            Nuestra tienda se especializa en productos 100% orgánicos certificados,
                            cultivados sin pesticidas químicos ni fertilizantes sintéticos. Cada artículo
                            es seleccionado cuidadosamente para garantizar la máxima calidad y frescura,
                            apoyando a productores locales y promoviendo prácticas agrícolas sostenibles.
                        </p>
                    </div>
                </div>
            </section>

            <section className="store-content">
                <GoogleSheetIntegration />
            </section>
        </div>
    );
};

export default Home;
