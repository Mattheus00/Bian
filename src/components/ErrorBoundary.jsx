import React, { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error(error, info);
  }

  render() {
    if (this.state.error) {
      return (
        <section className="grid min-h-screen place-items-center bg-night px-6 text-center text-white">
          <div className="max-w-md rounded-3xl border border-white/10 bg-white/[0.06] p-8 shadow-glow backdrop-blur-xl">
            <p className="text-xs uppercase tracking-[0.28em] text-roseSoft">
              erro ao carregar
            </p>
            <h1 className="mt-4 font-serif text-4xl">A surpresa quase abriu</h1>
            <p className="mt-4 text-sm leading-7 text-white/65">
              Atualize a pagina. Se continuar assim, abra o console do navegador
              e veja a mensagem em vermelho.
            </p>
            <pre className="mt-5 max-h-40 overflow-auto whitespace-pre-wrap rounded-2xl bg-black/35 p-4 text-left text-xs leading-5 text-roseSoft">
              {this.state.error?.message || String(this.state.error)}
            </pre>
          </div>
        </section>
      );
    }

    return this.props.children;
  }
}
