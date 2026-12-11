#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/01f5d90f7b4a881b2051f8ba5ad33fd8b3871c3e8e61e848babb74c3ab76f48e/contract';
import startContract from '../../snapshots/01f5d90f7b4a881b2051f8ba5ad33fd8b3871c3e8e61e848babb74c3ab76f48e/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/3b506aae710f77d40c989299c7d2e53f4023fa5b73f5a684eed5decddd1fb000/contract';
import endContract from '../../snapshots/3b506aae710f77d40c989299c7d2e53f4023fa5b73f5a684eed5decddd1fb000/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  checkExpression,
  col,
  fn,
  primaryKey,
  sql,
} from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createTable({
        schema: 'public',
        table: 'ActivityLog',
        columns: [
          col('appVersion', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('device', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('method', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('path', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('platform', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('statusCode', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
          col('userId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'ActivityLog_platform_check_55f06f65',
            sql`"platform" IN ('android', 'ios', 'web', 'other')`,
          ),
        ],
      }),
      this.createIndex({
        schema: 'public',
        table: 'ActivityLog',
        index: 'ActivityLog_createdAt_idx_9575dbd7',
        columns: ['createdAt'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'ActivityLog',
        index: 'ActivityLog_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'ActivityLog',
        foreignKey: {
          name: 'ActivityLog_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
          onDelete: 'setNull',
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
