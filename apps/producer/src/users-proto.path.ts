import { existsSync } from 'fs';
import { join } from 'path';

export function defaultUsersProtoPath(): string {
  const emitted = join(__dirname, 'users.proto');
  if (existsSync(emitted)) return emitted;

  return join(process.cwd(), 'libs/proto/src/users.proto');
}
