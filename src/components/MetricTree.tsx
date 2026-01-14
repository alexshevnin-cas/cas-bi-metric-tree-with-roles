import React, { useState } from 'react';
import { ChevronDown, ChevronRight, TrendingUp, TrendingDown, Minus, Users, DollarSign, Target, Settings, CheckCircle, AlertTriangle } from 'lucide-react';

const MetricTree = () => {
  const [expanded, setExpanded] = useState({});
  const [selectedRole, setSelectedRole] = useState('all');
  const [activeTab, setActiveTab] = useState('tree');

  const roles = [
    { id: 'all', name: 'Все роли', color: 'bg-gray-500' },
    { id: 'portfolio', name: 'Portfolio Owner', color: 'bg-purple-500' },
    { id: 'app', name: 'App Owner', color: 'bg-blue-500' },
    { id: 'ua', name: 'UA Manager', color: 'bg-green-500' },
    { id: 'ads', name: 'Ads Manager', color: 'bg-orange-500' }
  ];

  const adsManagerWorkflows = [
    {
      id: 'audit',
      name: 'Аудит',
      icon: CheckCircle,
      description: 'Комплексная проверка настроек медиации',
      stages: [
        {
          name: 'Этап 1: Проверка сетей',
          tasks: [
            'Проверить список сетей, которые должны быть подключены',
            'Идентифицировать неактивные сети',
            'Включить и настроить неработающие сети',
            'Исправить ошибки интеграции'
          ],
          metrics: ['Active Networks', 'Network Status', 'Integration Errors']
        },
        {
          name: 'Этап 2: Оптимизация Ad Units',
          tasks: [
            'Анализ performance существующих ad units',
            'Добавление новых высокодоходных units',
            'Отключение units с низким доходом',
            'Перестановка units для оптимизации waterfall'
          ],
          metrics: ['Ad Unit Performance', 'Revenue per Ad Unit', 'Fill Rate by Unit']
        }
      ]
    },
    {
      id: 'new_networks',
      name: 'Подключение новых сетей',
      icon: Target,
      description: 'Процесс добавления рекламных сетей',
      stages: [
        {
          name: 'Процесс подключения',
          tasks: [
            'Идентифицировать новые сети для подключения',
            'Проверить, интегрирована ли сеть в приложение',
            'Если не интегрирована — запросить у клиента интеграцию',
            'После интеграции — подключить сеть со стороны медиации',
            'Настроить placement и waterfall'
          ],
          metrics: ['New Networks Added', 'Integration Requests', 'Time to Activation']
        }
      ]
    },
    {
      id: 'format_check',
      name: 'Проверка рекламных форматов',
      icon: AlertTriangle,
      description: 'Соответствие форматов документации',
      stages: [
        {
          name: 'Валидация форматов',
          tasks: [
            'Сравнить форматы в приложении с данными в "зелёнке"',
            'При несоответствии — запросить уточнение у менеджера',
            'Менеджер проверяет у клиента актуальные форматы',
            'Обновить документацию при добавлении новых форматов',
            'Синхронизировать настройки медиации с реальными форматами'
          ],
          metrics: ['Format Discrepancies', 'Documentation Updates', 'Client Confirmations']
        }
      ]
    },
    {
      id: 'test_networks',
      name: 'Тестируемые сети',
      icon: Settings,
      description: 'Управление сетями в стадии тестирования',
      stages: [
        {
          name: 'Ручное подключение',
          tasks: [
            'Определить сети на этапе тестирования',
            'Выбрать приложения для тестирования (не на все)',
            'Выполнить ручное подключение без использования бота',
            'Мониторить performance в тестовом режиме'
          ],
          metrics: ['Networks in Test', 'Test Performance', 'Apps in Test']
        },
        {
          name: 'Перевод на автоматизацию',
          tasks: [
            'Оценить результаты теста и принять решение',
            'После утверждения — передать отделу Иры',
            'Отдел Иры настраивает автоматическое подключение через бота',
            'Проверить корректность автоматизации'
          ],
          metrics: ['Networks Approved', 'Automated Networks', 'Bot Success Rate']
        }
      ]
    }
  ];

  const metricTree = {
    id: 'revenue',
    name: 'Total Revenue (Ad Revenue)',
    formula: 'Impressions × eCPM / 1000',
    description: 'Общая выручка от рекламы',
    icon: DollarSign,
    roles: ['portfolio', 'app', 'ads'],
    trend: 'up',
    value: '$850K',
    children: [
      {
        id: 'impressions',
        name: 'Total Impressions',
        formula: 'DAU × Sessions per DAU × Impressions per Session',
        description: 'Общее количество показов рекламы',
        roles: ['app', 'ads', 'ua'],
        trend: 'up',
        value: '425M',
        children: [
          {
            id: 'dau',
            name: 'DAU (Daily Active Users)',
            formula: 'New Users + Retained Users',
            description: 'Активные пользователи в день',
            icon: Users,
            roles: ['app', 'ua'],
            trend: 'up',
            value: '850K',
            children: [
              {
                id: 'new_users',
                name: 'New Users',
                formula: 'Installs × Install to Active Rate',
                description: 'Новые пользователи за день',
                roles: ['ua'],
                trend: 'up',
                value: '50K',
                children: [
                  {
                    id: 'installs',
                    name: 'Installs',
                    formula: 'Organic + Paid',
                    description: 'Установки приложений',
                    roles: ['ua'],
                    value: '65K'
                  },
                  {
                    id: 'install_rate',
                    name: 'Install to Active Rate',
                    formula: 'First Open / Installs',
                    description: 'Конверсия в активацию',
                    roles: ['ua'],
                    value: '77%'
                  }
                ]
              },
              {
                id: 'retained',
                name: 'Retained Users',
                formula: 'Previous DAU × Retention Rate',
                description: 'Вернувшиеся пользователи',
                roles: ['ua', 'app'],
                trend: 'up',
                value: '800K',
                children: [
                  {
                    id: 'd1',
                    name: 'D1 Retention',
                    description: 'Возврат на следующий день',
                    roles: ['ua'],
                    value: '45%'
                  },
                  {
                    id: 'd7',
                    name: 'D7 Retention',
                    description: 'Возврат через 7 дней',
                    roles: ['ua'],
                    value: '18%'
                  },
                  {
                    id: 'd30',
                    name: 'D30 Retention',
                    description: 'Возврат через 30 дней',
                    roles: ['ua'],
                    value: '8%'
                  }
                ]
              }
            ]
          },
          {
            id: 'sessions_per_dau',
            name: 'Sessions per DAU',
            formula: 'Total Sessions / DAU',
            description: 'Количество сессий на пользователя',
            roles: ['app', 'ua'],
            trend: 'stable',
            value: '4.2',
            children: [
              {
                id: 'session_freq',
                name: 'Session Frequency',
                description: 'Как часто открывают',
                roles: ['app'],
                value: '3.8x/day'
              },
              {
                id: 'session_length',
                name: 'Avg Session Length',
                description: 'Длительность сессии',
                roles: ['app'],
                value: '8.5 min'
              }
            ]
          },
          {
            id: 'imp_per_session',
            name: 'Impressions per Session',
            formula: 'Total Impressions / Total Sessions',
            description: 'Показов рекламы за сессию',
            roles: ['app', 'ads'],
            trend: 'stable',
            value: '2.8',
            children: [
              {
                id: 'ad_placements',
                name: 'Active Ad Placements',
                description: 'Количество рекламных мест',
                roles: ['ads', 'app'],
                value: '4'
              },
              {
                id: 'show_rate',
                name: 'Ad Show Rate',
                description: 'Частота показа рекламы',
                roles: ['ads'],
                value: '70%'
              }
            ]
          }
        ]
      },
      {
        id: 'ecpm',
        name: 'eCPM (effective CPM)',
        formula: '(Ad Revenue / Impressions) × 1000',
        description: 'Эффективная цена за 1000 показов',
        roles: ['ads', 'app'],
        trend: 'up',
        value: '$2.00',
        children: [
          {
            id: 'fill_rate',
            name: 'Fill Rate',
            formula: 'Filled Requests / Ad Requests',
            description: 'Процент заполненных запросов',
            roles: ['ads'],
            trend: 'up',
            value: '92%',
            children: [
              {
                id: 'waterfall',
                name: 'Waterfall Optimization',
                description: 'Настройка очередности сетей',
                roles: ['ads'],
                value: 'Optimized'
              },
              {
                id: 'bidding',
                name: 'Bidding Networks %',
                description: 'Доля bidding сетей',
                roles: ['ads'],
                value: '65%'
              }
            ]
          },
          {
            id: 'network_mix',
            name: 'Ad Network Mix',
            formula: 'Revenue weighted by network',
            description: 'Распределение по сетям',
            roles: ['ads'],
            trend: 'stable',
            value: 'Balanced',
            children: [
              {
                id: 'admob',
                name: 'AdMob Revenue %',
                description: 'Доля AdMob',
                roles: ['ads'],
                value: '35%'
              },
              {
                id: 'applovin',
                name: 'AppLovin Revenue %',
                description: 'Доля AppLovin',
                roles: ['ads'],
                value: '28%'
              },
              {
                id: 'ironsource',
                name: 'ironSource Revenue %',
                description: 'Доля ironSource',
                roles: ['ads'],
                value: '22%'
              },
              {
                id: 'others',
                name: 'Other Networks %',
                description: 'Прочие сети',
                roles: ['ads'],
                value: '15%'
              }
            ]
          },
          {
            id: 'geo_mix',
            name: 'Geo Mix',
            formula: 'Revenue weighted by country',
            description: 'Географическое распределение',
            roles: ['ads', 'ua'],
            trend: 'stable',
            value: 'Tier 1: 60%',
            children: [
              {
                id: 'tier1',
                name: 'Tier 1 Markets',
                description: 'US, UK, CA, AU, DE',
                roles: ['ads', 'ua'],
                value: '60%'
              },
              {
                id: 'tier2',
                name: 'Tier 2 Markets',
                description: 'EU, JP, KR',
                roles: ['ads', 'ua'],
                value: '25%'
              },
              {
                id: 'tier3',
                name: 'Tier 3 Markets',
                description: 'Rest of World',
                roles: ['ads', 'ua'],
                value: '15%'
              }
            ]
          },
          {
            id: 'format_mix',
            name: 'Ad Format Mix',
            description: 'Распределение по форматам',
            roles: ['ads'],
            value: 'Mixed',
            children: [
              {
                id: 'rewarded',
                name: 'Rewarded Video',
                description: 'eCPM и доля',
                roles: ['ads'],
                value: '$12.50 (40%)'
              },
              {
                id: 'interstitial',
                name: 'Interstitial',
                description: 'eCPM и доля',
                roles: ['ads'],
                value: '$8.20 (35%)'
              },
              {
                id: 'banner',
                name: 'Banner',
                description: 'eCPM и доля',
                roles: ['ads'],
                value: '$0.80 (25%)'
              }
            ]
          }
        ]
      }
    ]
  };

  const toggleExpand = (id) => {
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const isRelevantForRole = (metric) => {
    if (selectedRole === 'all') return true;
    return metric.roles && metric.roles.includes(selectedRole);
  };

  const getTrendIcon = (trend) => {
    if (trend === 'up') return <TrendingUp className="w-4 h-4 text-green-600" />;
    if (trend === 'down') return <TrendingDown className="w-4 h-4 text-red-600" />;
    return <Minus className="w-4 h-4 text-gray-400" />;
  };

  const renderMetric = (metric, level = 0) => {
    const isExpanded = expanded[metric.id];
    const hasChildren = metric.children && metric.children.length > 0;
    const isRelevant = isRelevantForRole(metric);
    const Icon = metric.icon;

    if (!isRelevant && selectedRole !== 'all') {
      return null;
    }

    return (
      <div key={metric.id} className={`${level > 0 ? 'ml-8' : ''} mb-2`}>
        <div
          className={`${
            isRelevant ? 'bg-white border-l-4 border-blue-500' : 'bg-gray-50 border-l-4 border-gray-300'
          } rounded-lg shadow-sm p-4 cursor-pointer hover:shadow-md transition-all ${
            level === 0 ? 'border-l-8' : ''
          }`}
          onClick={() => hasChildren && toggleExpand(metric.id)}
        >
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-3 flex-1">
              {hasChildren && (
                <div className="mt-1">
                  {isExpanded ? 
                    <ChevronDown className="w-5 h-5 text-gray-600" /> : 
                    <ChevronRight className="w-5 h-5 text-gray-600" />
                  }
                </div>
              )}
              
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  {Icon && <Icon className="w-5 h-5 text-blue-600" />}
                  <h3 className={`font-semibold ${level === 0 ? 'text-xl' : level === 1 ? 'text-lg' : 'text-base'} text-gray-800`}>
                    {metric.name}
                  </h3>
                  {metric.trend && getTrendIcon(metric.trend)}
                </div>
                
                {metric.formula && (
                  <code className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-700 block mb-2 font-mono">
                    {metric.formula}
                  </code>
                )}
                
                <p className="text-sm text-gray-600 mb-2">{metric.description}</p>
                
                {metric.roles && (
                  <div className="flex flex-wrap gap-1 mb-2">
                    {metric.roles.map(roleId => {
                      const role = roles.find(r => r.id === roleId);
                      return (
                        <span key={roleId} className={`${role.color} text-white text-xs px-2 py-0.5 rounded`}>
                          {role.name}
                        </span>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
            
            {metric.value && (
              <div className={`${level === 0 ? 'text-2xl' : level === 1 ? 'text-xl' : 'text-lg'} font-bold text-blue-600 ml-4`}>
                {metric.value}
              </div>
            )}
          </div>
        </div>

        {hasChildren && isExpanded && (
          <div className="mt-2">
            {metric.children.map(child => renderMetric(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  const renderWorkflows = () => {
    return (
      <div className="space-y-6">
        {adsManagerWorkflows.map(workflow => {
          const Icon = workflow.icon;
          return (
            <div key={workflow.id} className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="bg-orange-100 p-3 rounded-lg">
                  <Icon className="w-8 h-8 text-orange-600" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-800">{workflow.name}</h3>
                  <p className="text-gray-600 mt-1">{workflow.description}</p>
                </div>
              </div>

              {workflow.stages.map((stage, idx) => (
                <div key={idx} className="mb-6 last:mb-0">
                  <h4 className="font-semibold text-lg text-gray-800 mb-3 flex items-center gap-2">
                    <span className="bg-orange-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm">
                      {idx + 1}
                    </span>
                    {stage.name}
                  </h4>
                  
                  <div className="bg-gray-50 rounded-lg p-4 mb-3">
                    <p className="text-sm font-medium text-gray-700 mb-2">Задачи:</p>
                    <ul className="space-y-2">
                      {stage.tasks.map((task, taskIdx) => (
                        <li key={taskIdx} className="flex items-start gap-2 text-sm text-gray-700">
                          <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                          <span>{task}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {stage.metrics && (
                    <div className="bg-blue-50 rounded-lg p-3">
                      <p className="text-sm font-medium text-blue-900 mb-2">Ключевые метрики:</p>
                      <div className="flex flex-wrap gap-2">
                        {stage.metrics.map((metric, metricIdx) => (
                          <span key={metricIdx} className="bg-blue-200 text-blue-800 text-xs px-3 py-1 rounded-full font-medium">
                            {metric}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="max-w-6xl mx-auto p-6 bg-gray-50 min-h-screen">
      <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">CAS.AI — Metric Tree & Workflows</h1>
        <p className="text-gray-600 mb-4">Метрики и процессы для медиации и паблишинга</p>
        
        <div className="flex gap-2 mb-4">
          <button
            onClick={() => setActiveTab('tree')}
            className={`px-6 py-2 rounded-lg font-medium transition-all ${
              activeTab === 'tree'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Metric Tree
          </button>
          <button
            onClick={() => setActiveTab('workflows')}
            className={`px-6 py-2 rounded-lg font-medium transition-all ${
              activeTab === 'workflows'
                ? 'bg-orange-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Ads Manager Workflows
          </button>
        </div>

        {activeTab === 'tree' && (
          <>
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="text-sm font-medium text-gray-700">Фильтр по роли:</span>
              {roles.map(role => (
                <button
                  key={role.id}
                  onClick={() => setSelectedRole(role.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    selectedRole === role.id
                      ? `${role.color} text-white`
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {role.name}
                </button>
              ))}
            </div>

            <div className="bg-blue-50 border-l-4 border-blue-400 p-4">
              <p className="text-sm text-blue-800">
                <strong>Как использовать:</strong> Кликайте на метрики, чтобы развернуть их компоненты. 
                Формулы показывают, как метрика рассчитывается. Цветные теги показывают, какая роль отвечает за метрику.
              </p>
            </div>
          </>
        )}

        {activeTab === 'workflows' && (
          <div className="bg-orange-50 border-l-4 border-orange-400 p-4">
            <p className="text-sm text-orange-800">
              <strong>Рабочие процессы Ads Manager:</strong> Детальное описание задач по оптимизации медиации, 
              подключению сетей и проверке настроек.
            </p>
          </div>
        )}
      </div>

      {activeTab === 'tree' && (
        <>
          <div className="space-y-3">
            {renderMetric(metricTree)}
          </div>

          <div className="mt-6 bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-lg">
            <h3 className="font-semibold text-yellow-900 mb-2">💡 Как применять Metric Tree:</h3>
            <ul className="text-sm text-yellow-800 space-y-1">
              <li><strong>1. Диагностика:</strong> Revenue упал? Смотрите, что изменилось — DAU, Sessions, eCPM или Fill Rate</li>
              <li><strong>2. Приоритизация:</strong> Если eCPM = $2, а можно $2.50, то +25% к revenue без роста трафика</li>
              <li><strong>3. A/B тесты:</strong> Тестируйте изменения на одном уровне, измеряйте влияние на верхний</li>
              <li><strong>4. Дашборды:</strong> Каждая роль видит свою ветку дерева + связь с общим Revenue</li>
              <li><strong>5. Цели команды:</strong> Ads Manager улучшает eCPM, UA Manager растит DAU — оба влияют на Revenue</li>
            </ul>
          </div>
        </>
      )}

      {activeTab === 'workflows' && renderWorkflows()}
    </div>
  );
};

export default MetricTree;