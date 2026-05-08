import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import useScrollAnimation from '../hooks/useScrollAnimation';

function SkeletonCard() {
  return (
    <div style={{
      background: 'var(--bg-card)',
      borderRadius: 'var(--radius-lg)',
      border: '1px solid var(--border)',
      padding: '24px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '16px',
    }}>
      <div style={{
        width: '140px',
        height: '140px',
        borderRadius: 'var(--radius-md)',
        background: 'linear-gradient(90deg, var(--border) 25%, var(--border-light) 50%, var(--border) 75%)',
        backgroundSize: '200% 100%',
        animation: 'shimmer 1.5s infinite',
      }} />
      <div style={{
        width: '80%',
        height: '14px',
        borderRadius: '4px',
        background: 'linear-gradient(90deg, var(--border) 25%, var(--border-light) 50%, var(--border) 75%)',
        backgroundSize: '200% 100%',
        animation: 'shimmer 1.5s infinite',
      }} />
      <div style={{
        width: '60%',
        height: '14px',
        borderRadius: '4px',
        background: 'linear-gradient(90deg, var(--border) 25%, var(--border-light) 50%, var(--border) 75%)',
        backgroundSize: '200% 100%',
        animation: 'shimmer 1.5s infinite',
      }} />
      <div style={{
        width: '40%',
        height: '24px',
        borderRadius: '4px',
        background: 'linear-gradient(90deg, var(--border) 25%, var(--border-light) 50%, var(--border) 75%)',
        backgroundSize: '200% 100%',
        animation: 'shimmer 1.5s infinite',
        marginTop: '8px',
      }} />
      <div style={{
        width: '100%',
        height: '44px',
        borderRadius: 'var(--radius-sm)',
        background: 'linear-gradient(90deg, var(--border) 25%, var(--border-light) 50%, var(--border) 75%)',
        backgroundSize: '200% 100%',
        animation: 'shimmer 1.5s infinite',
      }} />
    </div>
  );
}

function ProdutoCard({ produto, index }) {
  const ref = useScrollAnimation(0.1);

  return (
    <div
      ref={ref}
      className="animate-on-scroll"
      style={{
        animationDelay: `${index * 0.05}s`,
        background: 'var(--bg-card)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border)',
        padding: '24px 24px 20px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
        position: 'relative',
        overflow: 'hidden',
        cursor: 'pointer',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-6px)';
        e.currentTarget.style.boxShadow = 'var(--shadow-xl)';
        e.currentTarget.style.borderColor = 'var(--primary-light)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
        e.currentTarget.style.borderColor = 'var(--border)';
      }}
    >
      <div style={{
        width: '140px',
        height: '140px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '8px',
        marginBottom: '4px',
        transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
        className="card-img-wrap"
      >
        <img
          src={produto.image}
          alt={produto.title}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
            filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.05))',
          }}
          loading="lazy"
        />
      </div>

      <span style={{
        fontSize: '11px',
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: '1.2px',
        color: 'var(--primary)',
        background: 'var(--primary-bg)',
        padding: '3px 10px',
        borderRadius: '20px',
        marginBottom: '8px',
      }}>
        {produto.category}
      </span>

      <h3 style={{
        fontSize: '14px',
        fontWeight: '600',
        lineHeight: '1.4',
        color: 'var(--text)',
        marginBottom: '8px',
        display: '-webkit-box',
        WebkitLineClamp: '2',
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden',
        minHeight: '39px',
      }}>
        {produto.title}
      </h3>

      <div style={{
        fontSize: '22px',
        fontWeight: '700',
        color: 'var(--primary-dark)',
        marginBottom: '14px',
        letterSpacing: '-0.5px',
      }}>
        R$ {produto.price.toFixed(2)}
      </div>

      <Link
        to={`/produtos/${produto.id}`}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '6px',
          width: '100%',
          padding: '11px 20px',
          borderRadius: 'var(--radius-sm)',
          fontWeight: '600',
          fontSize: '14px',
          textDecoration: 'none',
          color: '#fff',
          background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))',
          transition: 'all 0.25s',
          boxShadow: '0 2px 8px rgba(99, 102, 241, 0.3)',
          marginTop: 'auto',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(1.03)';
          e.currentTarget.style.boxShadow = '0 4px 14px rgba(99, 102, 241, 0.4)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'scale(1)';
          e.currentTarget.style.boxShadow = '0 2px 8px rgba(99, 102, 241, 0.3)';
        }}
      >
        Ver Detalhes
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="12 5 19 12 12 19" />
        </svg>
      </Link>
    </div>
  );
}

function ListaProdutos() {
  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(false);
  const heroRef = useScrollAnimation(0.1);

  useEffect(() => {
    let ativo = true;

    fetch('https://fakestoreapi.com/products')
      .then((resposta) => {
        if (!resposta.ok) throw new Error('Erro ao buscar produtos');
        return resposta.json();
      })
      .then((dados) => {
        if (!ativo) return;
        setProdutos(dados);
        setCarregando(false);
      })
      .catch(() => {
        if (!ativo) return;
        setErro(true);
        setCarregando(false);
      });

    return () => {
      ativo = false;
    };
  }, []);

  if (erro) {
    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '80px 20px',
        textAlign: 'center',
      }}>
        <div style={{
          width: '80px',
          height: '80px',
          borderRadius: '50%',
          background: '#fef2f2',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '24px',
          fontSize: '36px',
        }}>
          ⚠️
        </div>
        <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '8px', color: 'var(--text)' }}>
          Erro ao carregar produtos
        </h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
          Não foi possível conectar ao servidor. Tente novamente mais tarde.
        </p>
        <button
          onClick={() => window.location.reload()}
          style={{
            padding: '12px 32px',
            borderRadius: 'var(--radius-sm)',
            border: 'none',
            background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))',
            color: '#fff',
            fontWeight: '600',
            fontSize: '14px',
            cursor: 'pointer',
            transition: 'transform 0.2s, box-shadow 0.2s',
            boxShadow: '0 2px 8px rgba(99, 102, 241, 0.3)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.03)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
          }}
        >
          Tentar novamente
        </button>
      </div>
    );
  }

  return (
    <div>
      <section style={{
        textAlign: 'center',
        padding: '48px 20px 56px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute',
          top: '-50%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '800px',
          height: '800px',
          background: 'radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div ref={heroRef} className="animate-on-scroll">
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'var(--primary-bg)',
            padding: '8px 18px',
            borderRadius: '20px',
            marginBottom: '20px',
            fontSize: '13px',
            fontWeight: '600',
            color: 'var(--primary)',
          }}>
            <span style={{ fontSize: '16px' }}>✨</span>
            Catálogo Digital
          </div>
          <h1 style={{
            fontSize: 'clamp(32px, 5vw, 52px)',
            fontWeight: '800',
            lineHeight: '1.15',
            letterSpacing: '-1.5px',
            color: 'var(--text)',
            marginBottom: '16px',
          }}>
            Nossa{' '}
            <span style={{
              background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
              Loja Virtual
            </span>
          </h1>
          <p style={{
            fontSize: '18px',
            color: 'var(--text-secondary)',
            maxWidth: '560px',
            margin: '0 auto 32px',
            lineHeight: '1.7',
          }}>
            Confira nossa seleção de produtos com os melhores preços e qualidade.
          </p>
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '12px',
            flexWrap: 'wrap',
          }}>
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '8px 16px',
              borderRadius: 'var(--radius-sm)',
              background: 'var(--bg)',
              border: '1px solid var(--border)',
              fontSize: '13px',
              fontWeight: '500',
              color: 'var(--text-secondary)',
            }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
              Entrega Rápida
            </span>
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '8px 16px',
              borderRadius: 'var(--radius-sm)',
              background: 'var(--bg)',
              border: '1px solid var(--border)',
              fontSize: '13px',
              fontWeight: '500',
              color: 'var(--text-secondary)',
            }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z" /><circle cx="12" cy="10" r="3" /></svg>
              Qualidade Garantida
            </span>
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '8px 16px',
              borderRadius: 'var(--radius-sm)',
              background: 'var(--bg)',
              border: '1px solid var(--border)',
              fontSize: '13px',
              fontWeight: '500',
              color: 'var(--text-secondary)',
            }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" /><path d="M12 18V6" /></svg>
              Melhores Preços
            </span>
          </div>
        </div>
      </section>

      {carregando ? (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
          gap: '24px',
        }}>
          {Array.from({ length: 8 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : (
        <>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '24px',
            flexWrap: 'wrap',
            gap: '12px',
          }}>
            <h2 style={{
              fontSize: '20px',
              fontWeight: '700',
              color: 'var(--text)',
            }}>
              Todos os Produtos
              <span style={{
                color: 'var(--text-muted)',
                fontWeight: '400',
                fontSize: '16px',
                marginLeft: '8px',
              }}>
                ({produtos.length} itens)
              </span>
            </h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
            gap: '24px',
          }}>
            {produtos.map((produto, index) => (
              <ProdutoCard key={produto.id} produto={produto} index={index} />
            ))}
          </div>
        </>
      )}

      <div style={{
        textAlign: 'center',
        padding: '48px 20px 16px',
        color: 'var(--text-muted)',
        fontSize: '13px',
      }}>
        &copy; {new Date().getFullYear()} Catálogo de Produtos. Todos os direitos reservados.
      </div>
    </div>
  );
}

export default ListaProdutos;
