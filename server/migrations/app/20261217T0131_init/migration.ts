#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/54c4dce1f1961876887d045c64305c1e145c777c807d1e9f1500f9b6e17a67f6/contract';
import endContract from '../../snapshots/54c4dce1f1961876887d045c64305c1e145c777c807d1e9f1500f9b6e17a67f6/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  checkExpression,
  col,
  fn,
  lit,
  primaryKey,
  sql,
} from '@prisma/orm-postgres/migration';

export default class M extends Migration<never, End> {
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createSchema({ schema: 'public' }),
      this.createTable({
        schema: 'public',
        table: 'attendances',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('dailyRate', 'numeric(10,2)', {
            notNull: true,
            codecRef: { codecId: 'pg/numeric@1', typeParams: { precision: 10, scale: 2 } },
          }),
          col('date', 'date', { notNull: true, codecRef: { codecId: 'pg/date-string@1' } }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('note', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('status', 'text', {
            notNull: true,
            default: lit('PRESENT'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('workHours', 'numeric(5,2)', {
            codecRef: { codecId: 'pg/numeric@1', typeParams: { precision: 5, scale: 2 } },
          }),
          col('workerId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'attendances_status_check_23d488f3',
            sql`"status" IN ('PRESENT', 'ABSENT')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'daily_trips',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('date', 'date', { notNull: true, codecRef: { codecId: 'pg/date-string@1' } }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('note', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('ratePerTrip', 'numeric(10,2)', {
            notNull: true,
            codecRef: { codecId: 'pg/numeric@1', typeParams: { precision: 10, scale: 2 } },
          }),
          col('tripCount', 'int4', {
            notNull: true,
            default: lit(0),
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('workerId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression('daily_trips_count_not_negative_977aeaef', sql`"tripCount" >= 0`),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'salary_adjustments',
        columns: [
          col('amount', 'numeric(10,2)', {
            notNull: true,
            codecRef: { codecId: 'pg/numeric@1', typeParams: { precision: 10, scale: 2 } },
          }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('date', 'date', { notNull: true, codecRef: { codecId: 'pg/date-string@1' } }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('reason', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('type', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('weeklySummaryId', 'uuid', { codecRef: { codecId: 'pg/uuid@1' } }),
          col('workerId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression('salary_adjustments_amount_positive_2612d8b9', sql`amount > 0`),
          checkExpression(
            'salary_adjustments_type_check_395af5a8',
            sql`"type" IN ('BONUS', 'OVERTIME', 'DEDUCTION', 'ADVANCE')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'users',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('email', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('name', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('password', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('phone', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('role', 'text', {
            notNull: true,
            default: lit('USER'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('status', 'text', {
            notNull: true,
            default: lit('ACTIVE'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression('users_role_check_1954e8c0', sql`"role" IN ('USER', 'ADMIN')`),
          checkExpression('users_status_check_ee520df2', sql`"status" IN ('ACTIVE', 'INACTIVE')`),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'weekly_summaries',
        columns: [
          col('advanceAmount', 'numeric(12,2)', {
            notNull: true,
            default: lit('0.00'),
            codecRef: { codecId: 'pg/numeric@1', typeParams: { precision: 12, scale: 2 } },
          }),
          col('baseAmount', 'numeric(12,2)', {
            notNull: true,
            default: lit('0.00'),
            codecRef: { codecId: 'pg/numeric@1', typeParams: { precision: 12, scale: 2 } },
          }),
          col('bonusAmount', 'numeric(12,2)', {
            notNull: true,
            default: lit('0.00'),
            codecRef: { codecId: 'pg/numeric@1', typeParams: { precision: 12, scale: 2 } },
          }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('dailyRate', 'numeric(10,2)', {
            codecRef: { codecId: 'pg/numeric@1', typeParams: { precision: 10, scale: 2 } },
          }),
          col('deductionAmount', 'numeric(12,2)', {
            notNull: true,
            default: lit('0.00'),
            codecRef: { codecId: 'pg/numeric@1', typeParams: { precision: 12, scale: 2 } },
          }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('netPayable', 'numeric(12,2)', {
            notNull: true,
            default: lit('0.00'),
            codecRef: { codecId: 'pg/numeric@1', typeParams: { precision: 12, scale: 2 } },
          }),
          col('overtimeAmount', 'numeric(12,2)', {
            notNull: true,
            default: lit('0.00'),
            codecRef: { codecId: 'pg/numeric@1', typeParams: { precision: 12, scale: 2 } },
          }),
          col('paidAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('paymentNote', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('status', 'text', {
            notNull: true,
            default: lit('DRAFT'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('totalDaysWorked', 'int4', {
            notNull: true,
            default: lit(0),
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('totalTrips', 'int4', {
            notNull: true,
            default: lit(0),
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('tripAmount', 'numeric(12,2)', {
            notNull: true,
            default: lit('0.00'),
            codecRef: { codecId: 'pg/numeric@1', typeParams: { precision: 12, scale: 2 } },
          }),
          col('tripRate', 'numeric(10,2)', {
            codecRef: { codecId: 'pg/numeric@1', typeParams: { precision: 10, scale: 2 } },
          }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('weekEndDate', 'date', { notNull: true, codecRef: { codecId: 'pg/date-string@1' } }),
          col('weekStartDate', 'date', {
            notNull: true,
            codecRef: { codecId: 'pg/date-string@1' },
          }),
          col('workerId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'weekly_summaries_status_check_54af39d0',
            sql`"status" IN ('DRAFT', 'FINALIZED', 'PAID')`,
          ),
          checkExpression(
            'weekly_summaries_valid_range_47b2ca38',
            sql`"weekEndDate" >= "weekStartDate"`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'workers',
        columns: [
          col('address', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('age', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('dailySalary', 'numeric(10,2)', {
            codecRef: { codecId: 'pg/numeric@1', typeParams: { precision: 10, scale: 2 } },
          }),
          col('email', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('payType', 'text', {
            notNull: true,
            default: lit('DAILY'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('phoneNumber', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('profilePicture', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('status', 'text', {
            notNull: true,
            default: lit('ACTIVE'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('tripRate', 'numeric(10,2)', {
            codecRef: { codecId: 'pg/numeric@1', typeParams: { precision: 10, scale: 2 } },
          }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'workers_payType_check_226b78ab',
            sql`"payType" IN ('DAILY', 'PER_TRIP')`,
          ),
          checkExpression(
            'workers_rate_matches_pay_type_22b2804c',
            sql`("payType" = 'DAILY' AND "dailySalary" IS NOT NULL) OR ("payType" = 'PER_TRIP' AND "tripRate" IS NOT NULL)`,
          ),
          checkExpression('workers_status_check_ee520df2', sql`"status" IN ('ACTIVE', 'INACTIVE')`),
        ],
      }),
      this.addUnique({
        schema: 'public',
        table: 'attendances',
        constraint: 'attendances_workerId_date_key',
        columns: ['workerId', 'date'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'daily_trips',
        constraint: 'daily_trips_workerId_date_key',
        columns: ['workerId', 'date'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'users',
        constraint: 'users_email_key',
        columns: ['email'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'weekly_summaries',
        constraint: 'weekly_summaries_workerId_weekStartDate_key',
        columns: ['workerId', 'weekStartDate'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'workers',
        constraint: 'workers_email_key',
        columns: ['email'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'attendances',
        index: 'attendances_date_status_idx_0acbee00',
        columns: ['date', 'status'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'attendances',
        index: 'attendances_workerId_idx_0b8f3a7c',
        columns: ['workerId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'daily_trips',
        index: 'daily_trips_date_idx_b4ca319c',
        columns: ['date'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'daily_trips',
        index: 'daily_trips_workerId_idx_0b8f3a7c',
        columns: ['workerId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'salary_adjustments',
        index: 'salary_adjustments_type_date_idx_d1cd9ad4',
        columns: ['type', 'date'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'salary_adjustments',
        index: 'salary_adjustments_weeklySummaryId_idx_0a9e7b4e',
        columns: ['weeklySummaryId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'salary_adjustments',
        index: 'salary_adjustments_workerId_date_idx_f6ae6267',
        columns: ['workerId', 'date'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'salary_adjustments',
        index: 'salary_adjustments_workerId_idx_0b8f3a7c',
        columns: ['workerId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'users',
        index: 'users_role_status_idx_e87879e1',
        columns: ['role', 'status'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'weekly_summaries',
        index: 'weekly_summaries_weekStartDate_status_idx_f6e95484',
        columns: ['weekStartDate', 'status'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'weekly_summaries',
        index: 'weekly_summaries_workerId_idx_0b8f3a7c',
        columns: ['workerId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'weekly_summaries',
        index: 'weekly_summaries_workerId_status_idx_ce3460d3',
        columns: ['workerId', 'status'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'workers',
        index: 'workers_name_idx_ce87e6ba',
        columns: ['name'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'workers',
        index: 'workers_status_payType_idx_53cfbce8',
        columns: ['status', 'payType'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'attendances',
        foreignKey: {
          name: 'attendances_workerId_fkey',
          columns: ['workerId'],
          references: { schema: 'public', table: 'workers', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'daily_trips',
        foreignKey: {
          name: 'daily_trips_workerId_fkey',
          columns: ['workerId'],
          references: { schema: 'public', table: 'workers', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'salary_adjustments',
        foreignKey: {
          name: 'salary_adjustments_weeklySummaryId_fkey',
          columns: ['weeklySummaryId'],
          references: { schema: 'public', table: 'weekly_summaries', columns: ['id'] },
          onDelete: 'setNull',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'salary_adjustments',
        foreignKey: {
          name: 'salary_adjustments_workerId_fkey',
          columns: ['workerId'],
          references: { schema: 'public', table: 'workers', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'weekly_summaries',
        foreignKey: {
          name: 'weekly_summaries_workerId_fkey',
          columns: ['workerId'],
          references: { schema: 'public', table: 'workers', columns: ['id'] },
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
