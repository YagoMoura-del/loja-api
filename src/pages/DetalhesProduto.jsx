import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import useScrollAnimation from '../hooks/useScrollAnimation';

function DetalhesProduto() {
  const { id } = useParams();
  const [produto, setProduto] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(false);
  const contentRef = useScrollAnimation(0.1);
  const imageRef = useScrollAnimation(0.1);

  useEffect(() => {
    let ativo = true;

    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((resposta) => {
        if (!resposta.ok) throw new Error('Produto não encontrado');
        return resposta.json();
      })
      .then((dados) => {
        if (!ativo) return;
        if (!dados || dados.id == null) throw new Error('Produto inexistente');
        setProduto(dados);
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
  }, [id]);

  if (carregando) {
    return (
      <div style={{
        display: 'flex',
        gap: '48px',
        alignItems: 'flex-start',
        flexWrap: 'wrap',
      }}>
        <div style={{
          flex: '1 1 380px',
          aspectRatio: '1',
          borderRadius: 'var(--radius-lg)',
          background: 'linear-gradient(90deg, var(--border) 25%, var(--border-light) 50%, var(--border) 75%)',
          backgroundSize: '200% 100%',
          animation: 'shimmer 1.5s infinite',
        }} />
        <div style={{
          flex: '1 1 400px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
        }}>
          <div style={{
            width: '30%',
            height: '16px',
            borderRadius: '4px',
            background: 'linear-gradient(90deg, var(--border) 25%, var(--border-light) 50%, var(--border) 75%)',
            backgroundSize: '200% 100%',
            animation: 'shimmer 1.5s infinite',
          }} />
          <div style={{
            width: '90%',
            height: '28px',
            borderRadius: '4px',
            background: 'linear-gradient(90deg, var(--border) 25%, var(--border-light) 50%, var(--border) 75%)',
            backgroundSize: '200% 100%',
            animation: 'shimmer 1.5s infinite',
          }} />
          <div style={{
            width: '40%',
            height: '36px',
            borderRadius: '4px',
            background: 'linear-gradient(90deg, var(--border) 25%, var(--border-light) 50%, var(--border) 75%)',
            backgroundSize: '200% 100%',
            animation: 'shimmer 1.5s infinite',
          }} />
          <div style={{
            width: '100%',
            height: '120px',
            borderRadius: '4px',
            background: 'linear-gradient(90deg, var(--border) 25%, var(--border-light) 50%, var(--border) 75%)',
            backgroundSize: '200% 100%',
            animation: 'shimmer 1.5s infinite',
          }} />
          <div style={{
            width: '50%',
            height: '48px',
            borderRadius: 'var(--radius-sm)',
            background: 'linear-gradient(90deg, var(--border) 25%, var(--border-light) 50%, var(--border) 75%)',
            backgroundSize: '200% 100%',
            animation: 'shimmer 1.5s infinite',
            marginTop: '8px',
          }} />
        </div>
      </div>
    );
  }

  if (erro || !produto) {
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
          🔍
        </div>
        <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '12px', color: 'var(--text)' }}>
          Produto não encontrado
        </h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '28px' }}>
          O produto que você procura não está disponível.
        </p>
        <Link
          to="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '12px 28px',
            borderRadius: 'var(--radius-sm)',
            textDecoration: 'none',
            background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))',
            color: '#fff',
            fontWeight: '600',
            fontSize: '14px',
            boxShadow: '0 2px 8px rgba(99, 102, 241, 0.3)',
            transition: 'transform 0.2s',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.03)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
          Voltar para a Loja
        </Link>
      </div>
    );
  }

  return (
    <div>
      <Link
        to="/"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          color: 'var(--text-secondary)',
          textDecoration: 'none',
          fontSize: '14px',
          fontWeight: '500',
          marginBottom: '24px',
          padding: '8px 16px',
          borderRadius: 'var(--radius-sm)',
          transition: 'all 0.2s',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.color = 'var(--primary)';
          e.currentTarget.style.background = 'var(--primary-bg)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.color = 'var(--text-secondary)';
          e.currentTarget.style.background = 'transparent';
        }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="19" y1="12" x2="5" y2="12" />
          <polyline points="12 19 5 12 12 5" />
        </svg>
        Voltar para a Loja
      </Link>

      <div style={{
        display: 'flex',
        gap: '48px',
        alignItems: 'flex-start',
        flexWrap: 'wrap',
      }}>
        <div
          ref={imageRef}
          className="animate-on-scroll-scale"
          style={{
            flex: '1 1 380px',
            position: 'sticky',
            top: '96px',
          }}
        >
          <div style={{
            background: 'var(--bg-card)',
            borderRadius: 'var(--radius-xl)',
            border: '1px solid var(--border)',
            padding: '32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            aspectRatio: '1',
            boxShadow: 'var(--shadow-md)',
          }}>
            <img
              src={produto.image}
              alt={produto.title}
              style={{
                width: '80%',
                height: '80%',
                objectFit: 'contain',
                transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
                filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.06))',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.08)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
            />
          </div>
        </div>

        <div
          ref={contentRef}
          className="animate-on-scroll"
          style={{
            flex: '1 1 400px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}
        >
          <span style={{
            display: 'inline-flex',
            alignSelf: 'flex-start',
            fontSize: '12px',
            fontWeight: '600',
            textTransform: 'uppercase',
            letterSpacing: '1.2px',
            color: 'var(--primary)',
            background: 'var(--primary-bg)',
            padding: '4px 12px',
            borderRadius: '20px',
          }}>
            {produto.category}
          </span>

          <h1 style={{
            fontSize: 'clamp(24px, 3vw, 32px)',
            fontWeight: '700',
            lineHeight: '1.3',
            color: 'var(--text)',
            letterSpacing: '-0.5px',
          }}>
            {produto.title}
          </h1>

          <div style={{
            fontSize: 'clamp(28px, 4vw, 40px)',
            fontWeight: '800',
            color: 'var(--primary-dark)',
            letterSpacing: '-1px',
          }}>
            R$ {produto.price.toFixed(2)}
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '12px 16px',
            background: 'var(--bg-alt)',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border)',
          }}>
            <div style={{
              display: 'flex',
              gap: '2px',
              fontSize: '18px',
            }}>
              {[1, 2, 3, 4, 5].map((star) => (
                <span key={star} style={{
                  color: star <= Math.round(produto.rating?.rate || 0) ? 'var(--accent)' : 'var(--border)',
                }}>
                  ★
                </span>
              ))}
            </div>
            <span style={{
              fontWeight: '600',
              fontSize: '15px',
              color: 'var(--text)',
            }}>
              {produto.rating?.rate}
            </span>
            <span style={{
              color: 'var(--text-muted)',
              fontSize: '14px',
            }}>
              ({produto.rating?.count} avaliações)
            </span>
          </div>

          <div style={{
            borderTop: '1px solid var(--border)',
            paddingTop: '20px',
            marginTop: '4px',
          }}>
            <h3 style={{
              fontSize: '16px',
              fontWeight: '600',
              color: 'var(--text)',
              marginBottom: '10px',
            }}>
              Descrição
            </h3>
            <p style={{
              fontSize: '15px',
              lineHeight: '1.8',
              color: 'var(--text-secondary)',
            }}>
              {produto.description}
            </p>
          </div>

          <div style={{
            display: 'flex',
            gap: '12px',
            marginTop: '12px',
            flexWrap: 'wrap',
          }}>
            <Link
              to="/"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                flex: '1 1 180px',
                padding: '14px 28px',
                borderRadius: 'var(--radius-sm)',
                textDecoration: 'none',
                background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))',
                color: '#fff',
                fontWeight: '600',
                fontSize: '15px',
                boxShadow: '0 2px 8px rgba(99, 102, 241, 0.3)',
                transition: 'all 0.25s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(99, 102, 241, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(99, 102, 241, 0.3)';
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
              Ver Mais Produtos
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DetalhesProduto;
