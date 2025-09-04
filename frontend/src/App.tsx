import React, { useState, useEffect } from 'react';
import { User, BookOpen, Trophy, Target, Shuffle, Users, LogOut, Home, BarChart3 } from 'lucide-react';

// Tipos TypeScript
interface User {
  id: number;
  username: string;
  years_in_seminary: number;
  ward: string;
  stake: string;
  teacher_name: string;
  total_score: number;
  current_streak: number;
  max_streak: number;
}

interface GameData {
  gameType: string;
  reference?: string;
  keyPhrase?: string;
  phrase?: string;
  shuffledWords?: string[];
  options?: string[];
  correctAnswer: string | string[];
  correctAnswers?: string[];
  correctOrder?: string[];
  scriptureId?: number;
  authorityId?: number;
  imageUrl?: string;
  calling?: string;
  difficulty?: string;
}

interface GameResult {
  isCorrect: boolean;
  correctAnswer: string;
  fullText: string;
  message: string;
}

const API_BASE = 'http://localhost:3001/api';

// Componente de Login
const LoginForm = ({ onLogin }: { onLogin: (user: User) => void }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    years_in_seminary: 1,
    ward: '',
    stake: '',
    teacher_name: ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const endpoint = isLogin ? '/users/login' : '/users/register';
      const response = await fetch(`${API_BASE}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();
      
      if (response.ok && data.user) {
        onLogin(data.user);
        localStorage.setItem('user', JSON.stringify(data.user));
        if (data.token) {
          localStorage.setItem('token', data.token);
        }
      } else {
        alert(data.error || 'Error en la autenticación');
      }
    } catch (error) {
      alert('Error de conexión');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <BookOpen className="mx-auto h-12 w-12 text-blue-600 mb-4" />
          <h1 className="text-2xl font-bold text-gray-800">Juegos de Seminario</h1>
          <p className="text-gray-600 mt-2">Dominio de las Escrituras</p>
        </div>

        <div className="flex mb-6 bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => setIsLogin(true)}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
              isLogin ? 'bg-blue-600 text-white' : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Iniciar Sesión
          </button>
          <button
            onClick={() => setIsLogin(false)}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
              !isLogin ? 'bg-blue-600 text-white' : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Registrarse
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nombre de usuario
            </label>
            <input
              type="text"
              required
              value={formData.username}
              onChange={(e) => setFormData({...formData, username: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Contraseña
            </label>
            <input
              type="password"
              required
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {!isLogin && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Años en seminario
                </label>
                <select
                  value={formData.years_in_seminary}
                  onChange={(e) => setFormData({...formData, years_in_seminary: parseInt(e.target.value)})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value={1}>Primer año</option>
                  <option value={2}>Segundo año</option>
                  <option value={3}>Tercer año</option>
                  <option value={4}>Cuarto año</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Barrio
                  </label>
                  <input
                    type="text"
                    value={formData.ward}
                    onChange={(e) => setFormData({...formData, ward: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Estaca
                  </label>
                  <input
                    type="text"
                    value={formData.stake}
                    onChange={(e) => setFormData({...formData, stake: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nombre del maestro
                </label>
                <input
                  type="text"
                  value={formData.teacher_name}
                  onChange={(e) => setFormData({...formData, teacher_name: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
          >
            {loading ? 'Cargando...' : (isLogin ? 'Iniciar Sesión' : 'Registrarse')}
          </button>
        </form>
      </div>
    </div>
  );
};

// Componente del Dashboard
const Dashboard = ({ user, onStartGame, onLogout }: { 
  user: User; 
  onStartGame: (gameType: string) => void;
  onLogout: () => void;
}) => {
  const gameTypes = [
    { id: 'choose-key-phrase', name: 'Elige la Frase Clave', icon: Target, description: 'Identifica la frase clave de la escritura' },
    { id: 'choose-reference', name: 'Elige la Referencia', icon: BookOpen, description: 'Encuentra la referencia correcta' },
    { id: 'complete-phrase', name: 'Completa la Frase', icon: Trophy, description: 'Completa las palabras faltantes' },
    { id: 'order-phrase', name: 'Ordena la Frase', icon: Shuffle, description: 'Ordena las palabras correctamente' },
    { id: 'identify-authority', name: 'Identifica la Autoridad', icon: Users, description: 'Reconoce a las autoridades generales' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <BookOpen className="h-8 w-8 text-blue-600 mr-3" />
              <h1 className="text-xl font-semibold text-gray-900">Juegos de Seminario</h1>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">{user.username}</p>
                <p className="text-xs text-gray-500">Racha: {user.current_streak}</p>
              </div>
              <button
                onClick={onLogout}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <LogOut className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg p-6 shadow">
            <div className="flex items-center">
              <Trophy className="h-8 w-8 text-yellow-500" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Puntuación Total</p>
                <p className="text-2xl font-bold text-gray-900">{user.total_score}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg p-6 shadow">
            <div className="flex items-center">
              <Target className="h-8 w-8 text-green-500" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Racha Actual</p>
                <p className="text-2xl font-bold text-gray-900">{user.current_streak}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg p-6 shadow">
            <div className="flex items-center">
              <BarChart3 className="h-8 w-8 text-blue-500" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Mejor Racha</p>
                <p className="text-2xl font-bold text-gray-900">{user.max_streak}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg p-6 shadow">
            <div className="flex items-center">
              <BookOpen className="h-8 w-8 text-purple-500" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Año de Seminario</p>
                <p className="text-2xl font-bold text-gray-900">{user.years_in_seminary}°</p>
              </div>
            </div>
          </div>
        </div>

        {/* Game Selection */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Selecciona un Juego</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gameTypes.map((game) => {
              const IconComponent = game.icon;
              return (
                <button
                  key={game.id}
                  onClick={() => onStartGame(game.id)}
                  className="bg-white rounded-lg p-6 shadow hover:shadow-md transition-shadow text-left group"
                >
                  <div className="flex items-center mb-4">
                    <IconComponent className="h-8 w-8 text-blue-600 group-hover:text-blue-700" />
                    <h3 className="text-lg font-semibold text-gray-900 ml-3">{game.name}</h3>
                  </div>
                  <p className="text-gray-600">{game.description}</p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

// Componente del Juego
const GameInterface = ({ gameType, onBackToDashboard }: { 
  gameType: string; 
  onBackToDashboard: () => void;
}) => {
  const [gameData, setGameData] = useState<GameData | null>(null);
  const [userAnswer, setUserAnswer] = useState<string | string[]>('');
  const [gameResult, setGameResult] = useState<GameResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const loadGame = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE}/games/${gameType}`);
      const data = await response.json();
      setGameData(data);
      setUserAnswer(gameType === 'complete-phrase' || gameType === 'order-phrase' ? [] : '');
      setGameResult(null);
      setShowResult(false);
    } catch (error) {
      console.error('Error loading game:', error);
    } finally {
      setLoading(false);
    }
  };

  const submitAnswer = async () => {
    if (!gameData || !userAnswer) return;

    try {
      setLoading(true);
      const response = await fetch(`${API_BASE}/games/check-answer`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          gameType: gameData.gameType,
          scriptureId: gameData.scriptureId,
          authorityId: gameData.authorityId,
          userAnswer
        })
      });

      const result = await response.json();
      setGameResult(result);
      setShowResult(true);
    } catch (error) {
      console.error('Error submitting answer:', error);
    } finally {
      setLoading(false);
    }
  };

  const nextQuestion = () => {
    loadGame();
  };

  useEffect(() => {
    loadGame();
  }, [gameType]);

  if (loading && !gameData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando juego...</p>
        </div>
      </div>
    );
  }

  const getGameTitle = () => {
    switch (gameType) {
      case 'choose-key-phrase': return 'Elige la Frase Clave';
      case 'choose-reference': return 'Elige la Referencia';
      case 'complete-phrase': return 'Completa la Frase';
      case 'order-phrase': return 'Ordena la Frase';
      case 'identify-authority': return 'Identifica la Autoridad';
      default: return 'Juego';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <button
                onClick={onBackToDashboard}
                className="text-gray-400 hover:text-gray-600 transition-colors mr-4"
              >
                <Home className="h-5 w-5" />
              </button>
              <h1 className="text-xl font-semibold text-gray-900">{getGameTitle()}</h1>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {showResult ? (
          /* Pantalla de Resultados */
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <div className={`text-6xl mb-4 ${gameResult?.isCorrect ? 'text-green-500' : 'text-red-500'}`}>
              {gameResult?.isCorrect ? '✅' : '❌'}
            </div>
            <h2 className={`text-2xl font-bold mb-4 ${gameResult?.isCorrect ? 'text-green-600' : 'text-red-600'}`}>
              {gameResult?.message}
            </h2>
            
            <div className="bg-gray-50 rounded-lg p-6 mb-6 text-left">
              <h3 className="font-semibold text-gray-900 mb-2">Respuesta correcta:</h3>
              <p className="text-gray-700 mb-4">{gameResult?.correctAnswer}</p>
              
              {gameResult?.fullText && (
                <>
                  <h3 className="font-semibold text-gray-900 mb-2">Texto completo:</h3>
                  <p className="text-gray-700">{gameResult.fullText}</p>
                </>
              )}
            </div>

            <div className="flex gap-4 justify-center">
              <button
                onClick={nextQuestion}
                className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors"
              >
                Siguiente Pregunta
              </button>
              <button
                onClick={onBackToDashboard}
                className="bg-gray-300 text-gray-700 px-6 py-2 rounded-md hover:bg-gray-400 transition-colors"
              >
                Volver al Dashboard
              </button>
            </div>
          </div>
        ) : (
          /* Interfaz del Juego */
          <GameContent 
            gameData={gameData}
            userAnswer={userAnswer}
            setUserAnswer={setUserAnswer}
            onSubmit={submitAnswer}
            loading={loading}
          />
        )}
      </div>
    </div>
  );
};

// Componente del contenido específico de cada juego
const GameContent = ({ gameData, userAnswer, setUserAnswer, onSubmit, loading }: {
  gameData: GameData | null;
  userAnswer: string | string[];
  setUserAnswer: (answer: string | string[]) => void;
  onSubmit: () => void;
  loading: boolean;
}) => {
  if (!gameData) return null;

  const renderGameInterface = () => {
    switch (gameData.gameType) {
      case 'choose_key_phrase':
      case 'choose_reference':
        return (
          <div className="space-y-6">
            <div className="bg-blue-50 rounded-lg p-6 text-center">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {gameData.gameType === 'choose_key_phrase' ? 'Referencia:' : 'Frase clave:'}
              </h3>
              <p className="text-xl text-blue-700">
                {gameData.gameType === 'choose_key_phrase' ? gameData.reference : gameData.keyPhrase}
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-gray-900">Selecciona tu respuesta:</h3>
              {gameData.options?.map((option, index) => (
                <button
                  key={index}
                  onClick={() => setUserAnswer(option)}
                  className={`w-full p-4 text-left rounded-lg border-2 transition-colors ${
                    userAnswer === option 
                      ? 'border-blue-500 bg-blue-50' 
                      : 'border-gray-200 hover:border-gray-300 bg-white'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        );

      case 'complete_phrase':
        const words = gameData.phrase?.split(' ') || [];
        const blanks = words.filter(word => word === '________');
        
        return (
          <div className="space-y-6">
            <div className="bg-blue-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Completa la frase:</h3>
              <p className="text-xl leading-relaxed">{gameData.phrase}</p>
              {gameData.reference && (
                <p className="text-sm text-blue-600 mt-4">— {gameData.reference}</p>
              )}
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-gray-900">
                Escribe las palabras faltantes ({blanks.length} palabra{blanks.length !== 1 ? 's' : ''}):
              </h3>
              {blanks.map((_, index) => (
                <input
                  key={index}
                  type="text"
                  placeholder={`Palabra ${index + 1}`}
                  value={(userAnswer as string[])[index] || ''}
                  onChange={(e) => {
                    const newAnswers = [...(userAnswer as string[])];
                    newAnswers[index] = e.target.value;
                    setUserAnswer(newAnswers);
                  }}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              ))}
            </div>
          </div>
        );

      case 'order_phrase':
        return (
          <div className="space-y-6">
            <div className="bg-blue-50 rounded-lg p-6 text-center">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Referencia:</h3>
              <p className="text-xl text-blue-700">{gameData.reference}</p>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Arrastra para ordenar las palabras:</h3>
              
              {/* Palabras desordenadas */}
              <div className="bg-gray-100 rounded-lg p-4">
                <h4 className="text-sm font-medium text-gray-700 mb-3">Palabras disponibles:</h4>
                <div className="flex flex-wrap gap-2">
                  {gameData.shuffledWords?.map((word, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        const newOrder = [...(userAnswer as string[]), word];
                        setUserAnswer(newOrder);
                      }}
                      className="px-3 py-1 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors text-sm"
                    >
                      {word}
                    </button>
                  ))}
                </div>
              </div>

              {/* Orden actual */}
              <div className="bg-blue-50 rounded-lg p-4">
                <h4 className="text-sm font-medium text-gray-700 mb-3">Tu respuesta:</h4>
                <div className="flex flex-wrap gap-2 min-h-[40px]">
                  {(userAnswer as string[]).map((word, index) => (
                    <span
                      key={index}
                      onClick={() => {
                        const newOrder = (userAnswer as string[]).filter((_, i) => i !== index);
                        setUserAnswer(newOrder);
                      }}
                      className="px-3 py-1 bg-blue-200 text-blue-800 rounded-md cursor-pointer hover:bg-blue-300 transition-colors text-sm"
                    >
                      {word}
                    </span>
                  ))}
                </div>
                <button
                  onClick={() => setUserAnswer([])}
                  className="mt-2 text-xs text-gray-500 hover:text-gray-700"
                >
                  Limpiar todo
                </button>
              </div>
            </div>
          </div>
        );

      case 'identify_authority':
        return (
          <div className="space-y-6">
            <div className="text-center">
              <div className="bg-white rounded-lg shadow-md p-6 inline-block">
                <img
                    src={`http://localhost:3001${gameData.imageUrl}` || '/placeholder-person.jpg'}
                    alt="Autoridad"
                    className="w-48 h-48 object-cover rounded-lg mx-auto mb-4"
                    onError={(e) => {
                        (e.target as HTMLImageElement).src = '/placeholder-person.jpg'
                    }}
                    />
                <p className="text-sm text-gray-600">{gameData.calling}</p>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-gray-900 text-center">¿Quién es esta autoridad?</h3>
              {gameData.options?.map((option, index) => (
                <button
                  key={index}
                  onClick={() => setUserAnswer(option)}
                  className={`w-full p-4 text-left rounded-lg border-2 transition-colors ${
                    userAnswer === option 
                      ? 'border-blue-500 bg-blue-50' 
                      : 'border-gray-200 hover:border-gray-300 bg-white'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        );

      default:
        return <div>Tipo de juego no reconocido</div>;
    }
  };

  const canSubmit = () => {
    if (Array.isArray(userAnswer)) {
      return userAnswer.length > 0 && userAnswer.every(answer => answer.trim() !== '');
    }
    return userAnswer.toString().trim() !== '';
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-8">
      {renderGameInterface()}
      
      <div className="mt-8 text-center">
        <button
          onClick={onSubmit}
          disabled={!canSubmit() || loading}
          className="bg-blue-600 text-white px-8 py-3 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Verificando...' : 'Verificar Respuesta'}
        </button>
      </div>
    </div>
  );
};

// Componente Principal
export default function SeminaryGamesApp() {
  // Usuario de prueba para testing
  const [user, setUser] = useState<User | null>({
    id: 1,
    username: "Usuario de Prueba",
    years_in_seminary: 2,
    ward: "Barrio Central",
    stake: "Estaca Lima",
    teacher_name: "Hermano García",
    total_score: 150,
    current_streak: 5,
    max_streak: 12,
    created_at: new Date(),
    password: "",
    token: ""
  });
  const [currentView, setCurrentView] = useState<'login' | 'dashboard' | 'game'>('dashboard');
  const [currentGame, setCurrentGame] = useState<string>('');

  useEffect(() => {
    // Comentado temporalmente para testing
    // const savedUser = localStorage.getItem('user');
    // if (savedUser) {
    //   setUser(JSON.parse(savedUser));
    //   setCurrentView('dashboard');
    // }
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView('login');
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  const handleStartGame = (gameType: string) => {
    setCurrentGame(gameType);
    setCurrentView('game');
  };

  const handleBackToDashboard = () => {
    setCurrentView('dashboard');
    setCurrentGame('');
  };

  if (currentView === 'login' || !user) {
    return <LoginForm onLogin={handleLogin} />;
  }

  if (currentView === 'game') {
    return (
      <GameInterface 
        gameType={currentGame} 
        onBackToDashboard={handleBackToDashboard}
      />
    );
  }

  return (
    <Dashboard 
      user={user} 
      onStartGame={handleStartGame} 
      onLogout={handleLogout} 
    />
  );
}