
import 'reflect-metadata';
import {
  Injectable,
  Component,
  Inject,
  Optional,
  Self,
  SkipSelf,
  InjectionToken,
  OnInit,
  OnDestroy,
  AfterInject,
  rootInjector,
  createChildInjector,
  Injector,
} from './index';

// ============================================
// 1. Basic Injectable Service
// ============================================

@Injectable({ providedIn: 'root' })
class LoggerService implements OnInit, OnDestroy {
  private logs: string[] = [];

  onInit(): void {
    console.log('[LoggerService] Initialized');
  }

  onDestroy(): void {
    console.log('[LoggerService] Destroyed');
  }

  log(message: string): void {
    const timestamp = new Date().toISOString();
    const entry = `[${timestamp}] ${message}`;
    this.logs.push(entry);
    console.log(entry);
  }

  getLogs(): string[] {
    return [...this.logs];
  }
}

// ============================================
// 2. Injection Tokens for Configuration
// ============================================

const API_URL = new InjectionToken<string>('API_URL');
const API_KEY = new InjectionToken<string>('API_KEY');
const CONFIG = new InjectionToken<AppConfig>('CONFIG');

interface AppConfig {
  debug: boolean;
  maxRetries: number;
}

// ============================================
// 3. Service with Dependencies
// ============================================

@Injectable({ providedIn: 'root' })
class ApiService implements AfterInject {
  constructor(
    private logger: LoggerService,
    @Inject(API_URL) private apiUrl: string,
    @Optional() @Inject(API_KEY) private apiKey?: string
  ) {}

  afterInject(): void {
    this.logger.log(`ApiService configured with URL: ${this.apiUrl}`);
    if (this.apiKey) {
      this.logger.log('API Key is configured');
    }
  }

  async fetchData(endpoint: string): Promise<any> {
    this.logger.log(`Fetching: ${this.apiUrl}/${endpoint}`);
    return { data: `Response from ${endpoint}` };
  }
}

// ============================================
// 4. Transient Service (new instance each time)
// ============================================

@Injectable({ scope: 'transient' })
class RequestContext {
  public readonly requestId: string;
  public readonly timestamp: Date;

  constructor() {
    this.requestId = Math.random().toString(36).substring(7);
    this.timestamp = new Date();
    console.log(`[RequestContext] Created: ${this.requestId}`);
  }
}

// ============================================
// 5. Hierarchical Injection Example
// ============================================

@Injectable()
class DatabaseService {
  constructor(
    private logger: LoggerService,
    @Inject('DB_NAME') private dbName: string
  ) {}

  query(sql: string): void {
    this.logger.log(`[${this.dbName}] Executing: ${sql}`);
  }
}

// ============================================
// 6. Component with Local Providers
// ============================================

@Component({
  selector: 'user-profile',
  providers: [
    { provide: 'COMPONENT_ID', useValue: 'user-profile-001' },
  ],
})
class UserProfileComponent implements OnInit {
  constructor(
    private api: ApiService,
    @Inject('COMPONENT_ID') private componentId: string,
    @Optional() private context?: RequestContext
  ) {}

  onInit(): void {
    console.log(`[UserProfileComponent] Initialized with ID: ${this.componentId}`);
  }

  async loadUser(userId: string): Promise<void> {
    const user = await this.api.fetchData(`users/${userId}`);
    console.log('User loaded:', user);
  }
}

// ============================================
// 7. @Self and @SkipSelf Examples
// ============================================

@Injectable()
class ParentService {
  name = 'parent';
}

@Injectable()
class ChildService {
  constructor(
    @SkipSelf() private parentService: ParentService
  ) {
    console.log(`[ChildService] Using parent service: ${parentService.name}`);
  }
}

// ============================================
// Main Demo
// ============================================

async function main() {
  console.log('='.repeat(50));
  console.log('Mini-Angular DI Framework Demo');
  console.log('='.repeat(50));
  console.log();

  rootInjector.get(Injector);

  const appInjector = createChildInjector([
    { provide: API_URL, useValue: 'https://api.example.com' },
    { provide: API_KEY, useValue: 'secret-key-123' },
    { provide: CONFIG, useValue: { debug: true, maxRetries: 3 } },
    { provide: 'DB_NAME', useValue: 'main_database' },
    LoggerService,
    ApiService,
    DatabaseService,
  ], 'app');

  console.log('1. Basic Injectable Service');
  console.log('-'.repeat(50));
  const logger = appInjector.get(LoggerService);
  logger.log('Application started');
  console.log();

  console.log('2. Service with @Inject and @Optional');
  console.log('-'.repeat(50));
  const api = appInjector.get(ApiService);
  await api.fetchData('users');
  console.log();

  console.log('3. Transient Scope (new instance each time)');
  console.log('-'.repeat(50));
  const transientInjector = appInjector.createChild([RequestContext]);
  const ctx1 = transientInjector.get(RequestContext);
  const ctx2 = transientInjector.get(RequestContext);
  console.log(`Same instance? ${ctx1 === ctx2}`);
  console.log();

  console.log('4. Component with Local Providers');
  console.log('-'.repeat(50));
  const { instance: userProfile, injector: componentInjector } =
    appInjector.createComponentInjector(UserProfileComponent);
  await userProfile.loadUser('123');
  console.log();

  console.log('5. Hierarchical Injection (@SkipSelf)');
  console.log('-'.repeat(50));
  const parentInjector = createChildInjector([
    { provide: ParentService, useValue: { name: 'root-parent' } },
  ], 'parent');

  const childInjector = parentInjector.createChild([
    { provide: ParentService, useValue: { name: 'local-parent' } },
    ChildService,
  ], 'child');

  const childService = childInjector.get(ChildService);
  console.log();

  console.log('6. Factory Provider');
  console.log('-'.repeat(50));
  const factoryInjector = createChildInjector([
    LoggerService,
    {
      provide: 'GREETING',
      useFactory: (logger: LoggerService) => {
        logger.log('Creating greeting...');
        return 'Hello from factory!';
      },
      deps: [LoggerService],
    },
  ], 'factory');

  const greeting = factoryInjector.get<string>('GREETING');
  console.log('Greeting:', greeting);
  console.log();

  console.log('7. Injector Hierarchy Info');
  console.log('-'.repeat(50));
  console.log('Child injector path:', childInjector.getPath().join(' -> '));
  console.log('Component injector path:', componentInjector.getPath().join(' -> '));
  console.log();

  console.log('8. Cleanup');
  console.log('-'.repeat(50));
  await componentInjector.destroy();
  console.log('Component injector destroyed');
  console.log();

  console.log('='.repeat(50));
  console.log('Demo completed successfully!');
  console.log('='.repeat(50));
}

main().catch(console.error);
