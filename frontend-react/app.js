const {
  HashRouter,
  Routes,
  Route,
  Link,
  NavLink
} = ReactRouterDOM;

const AppShell = ({ children, title, subtitle }) => (
  <div className="app-shell">
    <header className="topbar app-header">
      <Link className="logo" to="/">
        <span className="logo-mark">M</span>
        <div>
          <p className="logo-name">MuvêApp</p>
          <p className="logo-tagline">{subtitle}</p>
        </div>
      </Link>
      <nav className="top-actions">
        <Link className="btn btn-ghost" to="/support">Suporte</Link>
        <Link className="btn btn-primary" to="/login">Entrar</Link>
      </nav>
    </header>
    <main className="app-main">
      <section className="app-hero">
        <span className="pill dark">{title}</span>
        <h1>{title}</h1>
        <p className="app-subtitle">{subtitle}</p>
      </section>
      {children}
    </main>
  </div>
);

const BottomNav = () => (
  <nav className="bottom-nav">
    <NavLink to="/passenger">Início</NavLink>
    <NavLink to="/ride">Corrida</NavLink>
    <NavLink to="/support">Suporte</NavLink>
    <NavLink to="/profile">Conta</NavLink>
  </nav>
);

const Landing = () => (
  <div className="app-shell">
    <header className="topbar app-header">
      <div className="logo">
        <span className="logo-mark">M</span>
        <div>
          <p className="logo-name">MuvêApp</p>
          <p className="logo-tagline">Mobilidade regional inteligente</p>
        </div>
      </div>
      <nav className="top-actions">
        <Link className="btn btn-ghost" to="/login">Entrar</Link>
        <Link className="btn btn-primary" to="/register">Cadastrar</Link>
      </nav>
    </header>

    <main className="app-main">
      <section className="app-hero">
        <span className="pill dark">Lançamento</span>
        <h1>Mobilidade premium para o interior.</h1>
        <p className="app-subtitle">
          Uma experiência leve, confiável e regional, pronta para crescer com você.
        </p>
        <div className="stat-cards">
          <div className="stat-card">
            <strong>+3 formas</strong>
            <span className="app-subtitle">de pagamento</span>
          </div>
          <div className="stat-card">
            <strong>100%</strong>
            <span className="app-subtitle">aprovado manualmente</span>
          </div>
          <div className="stat-card">
            <strong>24/7</strong>
            <span className="app-subtitle">suporte regional</span>
          </div>
        </div>
      </section>

      <section className="grid-two">
        <div className="card">
          <h2>Passageiro</h2>
          <p className="muted">Solicite corridas urbanas e intermunicipais com segurança.</p>
          <Link className="btn btn-primary" to="/passenger">Solicitar corrida</Link>
        </div>
        <div className="card">
          <h2>Motorista</h2>
          <p className="muted">Ganhe mais com corridas locais e apoio dedicado.</p>
          <Link className="btn btn-outline" to="/driver">Quero dirigir</Link>
        </div>
      </section>
    </main>
  </div>
);

const Passenger = () => (
  <AppShell title="Passageiro" subtitle="Solicite corridas com conforto e rapidez.">
    <section className="dashboard">
      <div className="grid-two">
        <div className="card">
          <h2>Solicitar corrida</h2>
          <form className="form-grid">
            <label>
              <span>Origem</span>
              <input type="text" placeholder="Rua, bairro ou ponto" />
            </label>
            <label>
              <span>Destino</span>
              <input type="text" placeholder="Cidade, bairro ou ponto" />
            </label>
            <label>
              <span>Forma de pagamento</span>
              <select>
                <option>Dinheiro</option>
                <option>Pix</option>
                <option>Cartão (em breve)</option>
              </select>
            </label>
            <div className="form-actions">
              <button className="btn btn-primary" type="submit">Solicitar</button>
              <button className="btn btn-outline" type="button">Salvar rota</button>
            </div>
          </form>
        </div>
        <div className="card">
          <h2>Corrida em andamento</h2>
          <div className="status-block">
            <p><strong>Motorista:</strong> João Silva</p>
            <p><strong>Tempo estimado:</strong> 8 min</p>
            <p><strong>Placa:</strong> OIR-2B11</p>
            <p><strong>Status:</strong> A caminho do embarque</p>
          </div>
          <button className="btn btn-outline w-100">Acompanhar no mapa</button>
        </div>
      </div>
      <div className="card dashboard-map">
        <h2>Mapa da rota</h2>
        <div className="map-frame large">
          <div className="map-dot origin"></div>
          <div className="map-line"></div>
          <div className="map-dot destination"></div>
        </div>
        <div className="status-block">
          <p><strong>Origem:</strong> Centro, Crato</p>
          <p><strong>Destino:</strong> Juazeiro do Norte</p>
          <p><strong>Tarifa estimada:</strong> R$ 28,90</p>
        </div>
      </div>
    </section>
    <BottomNav />
  </AppShell>
);

const Driver = () => (
  <AppShell title="Motorista" subtitle="Controle corridas e ganhos com facilidade.">
    <section className="grid-two">
      <div className="card">
        <h2>Chamadas disponíveis</h2>
        <div className="status-block">
          <p><strong>Origem:</strong> Praça da Sé</p>
          <p><strong>Destino:</strong> Rodoviária</p>
          <p><strong>Pagamento:</strong> Pix</p>
        </div>
        <div className="form-actions">
          <button className="btn btn-outline">Recusar</button>
          <button className="btn btn-primary">Aceitar</button>
        </div>
      </div>
      <div className="card">
        <h2>Envio de documentos</h2>
        <form className="form-grid">
          <label>
            <span>CNH</span>
            <input type="file" />
          </label>
          <label>
            <span>CRLV</span>
            <input type="file" />
          </label>
          <label>
            <span>Selfie</span>
            <input type="file" />
          </label>
          <button className="btn btn-primary" type="submit">Enviar para aprovação</button>
        </form>
      </div>
    </section>
    <BottomNav />
  </AppShell>
);

const Admin = () => (
  <AppShell title="Admin" subtitle="Visão regional e operações em tempo real.">
    <section className="metrics">
      <div className="card metric">
        <strong>1.284</strong>
        <span>Corridas realizadas</span>
      </div>
      <div className="card metric">
        <strong>312</strong>
        <span>Motoristas ativos</span>
      </div>
      <div className="card metric">
        <strong>R$ 92 mil</strong>
        <span>Faturamento mensal</span>
      </div>
    </section>
    <section className="grid-two">
      <div className="card">
        <h2>Aprovação de motoristas</h2>
        <ul className="list">
          <li>
            <div>
              <strong>Maria de Souza</strong>
              <span>Juazeiro do Norte · 3 docs enviados</span>
            </div>
            <div className="inline-actions">
              <button className="btn btn-outline">Reprovar</button>
              <button className="btn btn-primary">Aprovar</button>
            </div>
          </li>
        </ul>
      </div>
      <div className="card">
        <h2>Corridas em tempo real</h2>
        <div className="status-block">
          <p><strong>Corrida 24B1</strong></p>
          <p>Passageiro: Ana · Motorista: João</p>
          <p>Status: Em andamento · 8 min</p>
        </div>
      </div>
    </section>
    <BottomNav />
  </AppShell>
);

const Ride = () => (
  <AppShell title="Corrida" subtitle="Acompanhe o motorista em tempo real.">
    <section className="grid-two">
      <div className="card">
        <h2>Mapa da rota</h2>
        <div className="map-frame large">
          <div className="map-dot origin"></div>
          <div className="map-line"></div>
          <div className="map-dot destination"></div>
        </div>
      </div>
      <div className="card">
        <h2>Detalhes da corrida</h2>
        <div className="status-block">
          <p><strong>Status:</strong> Motorista a caminho</p>
          <p><strong>Motorista:</strong> João Silva · 4,9 ★</p>
          <p><strong>Veículo:</strong> Fiat Argo · OIR-2B11</p>
          <p><strong>Pagamento:</strong> Pix</p>
        </div>
        <button className="btn btn-outline w-100">Cancelar corrida</button>
      </div>
    </section>
    <BottomNav />
  </AppShell>
);

const Support = () => (
  <AppShell title="Suporte" subtitle="Equipe regional pronta para ajudar.">
    <section className="grid-two">
      <div className="card">
        <h2>Chat MuvêApp</h2>
        <form className="form-grid">
          <label>
            <span>Assunto</span>
            <input type="text" placeholder="Ex: Corrida cancelada" />
          </label>
          <label>
            <span>Mensagem</span>
            <textarea rows="4" placeholder="Descreva o que aconteceu"></textarea>
          </label>
          <button className="btn btn-primary" type="submit">Enviar mensagem</button>
        </form>
      </div>
      <div className="card">
        <h2>WhatsApp regional</h2>
        <p className="muted">Atendimento das 6h às 22h com equipe no interior do Ceará.</p>
        <div className="status-block">
          <p><strong>Telefone:</strong> (88) 9 9898-0000</p>
          <p><strong>Tempo médio:</strong> 3 minutos</p>
        </div>
        <button className="btn btn-outline w-100">Abrir WhatsApp</button>
      </div>
    </section>
    <BottomNav />
  </AppShell>
);

const Login = () => (
  <AppShell title="Entrar" subtitle="Receba o código OTP e acesse sua conta.">
    <section className="card form-card">
      <form className="form-grid">
        <label>
          <span>Telefone</span>
          <input type="tel" placeholder="(88) 9 9999-9999" required />
        </label>
        <label>
          <span>Código OTP</span>
          <input type="text" placeholder="Digite o código recebido" />
        </label>
        <div className="form-actions">
          <button className="btn btn-outline" type="button">Enviar OTP</button>
          <button className="btn btn-primary" type="submit">Entrar</button>
        </div>
      </form>
    </section>
  </AppShell>
);

const Register = () => (
  <AppShell title="Cadastro" subtitle="Crie sua conta e escolha seu perfil.">
    <section className="card form-card">
      <form className="form-grid">
        <label>
          <span>Nome completo</span>
          <input type="text" placeholder="Seu nome" required />
        </label>
        <label>
          <span>Telefone</span>
          <input type="tel" placeholder="(88) 9 9999-9999" required />
        </label>
        <label>
          <span>E-mail (opcional)</span>
          <input type="email" placeholder="voce@email.com" />
        </label>
        <label>
          <span>Perfil</span>
          <select required>
            <option value="">Selecione</option>
            <option value="passenger">Passageiro</option>
            <option value="driver">Motorista</option>
          </select>
        </label>
        <div className="form-actions">
          <button className="btn btn-primary" type="submit">Enviar cadastro</button>
        </div>
      </form>
    </section>
  </AppShell>
);

const Profile = () => (
  <AppShell title="Conta" subtitle="Ajuste dados e preferências.">
    <section className="grid-two">
      <div className="card">
        <h2>Dados pessoais</h2>
        <form className="form-grid">
          <label>
            <span>Nome completo</span>
            <input type="text" value="Ana Rodrigues" readOnly />
          </label>
          <label>
            <span>Telefone</span>
            <input type="tel" value="(88) 9 9999-9999" readOnly />
          </label>
          <label>
            <span>E-mail</span>
            <input type="email" value="ana@email.com" readOnly />
          </label>
        </form>
      </div>
      <div className="card">
        <h2>Preferências</h2>
        <form className="form-grid">
          <label>
            <span>Forma de pagamento padrão</span>
            <select>
              <option>Pix</option>
              <option>Dinheiro</option>
              <option>Cartão (em breve)</option>
            </select>
          </label>
          <label>
            <span>Notificações</span>
            <select>
              <option>Receber atualizações de corrida</option>
              <option>Somente alertas críticos</option>
            </select>
          </label>
          <button className="btn btn-outline" type="button">Sair</button>
        </form>
      </div>
    </section>
    <BottomNav />
  </AppShell>
);

const App = () => (
  <HashRouter>
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/passenger" element={<Passenger />} />
      <Route path="/driver" element={<Driver />} />
      <Route path="/admin" element={<Admin />} />
      <Route path="/ride" element={<Ride />} />
      <Route path="/support" element={<Support />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/profile" element={<Profile />} />
    </Routes>
  </HashRouter>
);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
