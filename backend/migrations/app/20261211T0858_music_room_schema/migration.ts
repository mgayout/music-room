#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/01f5d90f7b4a881b2051f8ba5ad33fd8b3871c3e8e61e848babb74c3ab76f48e/contract';
import endContract from '../../snapshots/01f5d90f7b4a881b2051f8ba5ad33fd8b3871c3e8e61e848babb74c3ab76f48e/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/b7785f908d807eb65cc0e997648f4d1c9989ba0557ad3cf02cefdfda3c921565/contract';
import startContract from '../../snapshots/b7785f908d807eb65cc0e997648f4d1c9989ba0557ad3cf02cefdfda3c921565/contract.json' with { type: 'json' };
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

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createTable({
        schema: 'public',
        table: 'AuthToken',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('expiresAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('tokenHash', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('type', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('usedAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('userId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'AuthToken_type_check_c88c716f',
            sql`"type" IN ('email_verification', 'password_reset')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'Event',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('description', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('endsAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('latitude', 'float8', { codecRef: { codecId: 'pg/float8@1' } }),
          col('longitude', 'float8', { codecRef: { codecId: 'pg/float8@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('ownerId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('radiusMeters', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
          col('startsAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('visibility', 'text', {
            notNull: true,
            default: lit('public'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('votePolicy', 'text', {
            notNull: true,
            default: lit('everyone'),
            codecRef: { codecId: 'pg/text@1' },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'Event_visibility_check_b9e4faaa',
            sql`"visibility" IN ('public', 'private')`,
          ),
          checkExpression(
            'Event_votePolicy_check_54a40a84',
            sql`"votePolicy" IN ('everyone', 'invited', 'location')`,
          ),
          checkExpression(
            'event_location_required_74baa5b1',
            sql`"votePolicy" <> 'location' OR ("latitude" IS NOT NULL AND "longitude" IS NOT NULL AND "radiusMeters" IS NOT NULL)`,
          ),
          checkExpression(
            'event_time_range_6ac75e9e',
            sql`"startsAt" IS NULL OR "endsAt" IS NULL OR "startsAt" < "endsAt"`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'EventMember',
        columns: [
          col('canVote', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('eventId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('userId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['eventId', 'userId'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'EventTrack',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('eventId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('playedAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('proposedById', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('score', 'int4', {
            notNull: true,
            default: lit(0),
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('status', 'text', {
            notNull: true,
            default: lit('queued'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('trackId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'EventTrack_status_check_5af2ddcf',
            sql`"status" IN ('queued', 'playing', 'played')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'Friendship',
        columns: [
          col('addresseeId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('requesterId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('status', 'text', {
            notNull: true,
            default: lit('pending'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [
          primaryKey(['requesterId', 'addresseeId']),
          checkExpression(
            'Friendship_status_check_d95066e1',
            sql`"status" IN ('pending', 'accepted')`,
          ),
          checkExpression('friendship_not_self_e7f55968', sql`"requesterId" <> "addresseeId"`),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'OAuthAccount',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('provider', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('providerAccountId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('userId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'OAuthAccount_provider_check_35776927',
            sql`"provider" IN ('google', 'facebook')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'Playlist',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('description', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('editPolicy', 'text', {
            notNull: true,
            default: lit('everyone'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('ownerId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('version', 'int4', {
            notNull: true,
            default: lit(0),
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('visibility', 'text', {
            notNull: true,
            default: lit('public'),
            codecRef: { codecId: 'pg/text@1' },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'Playlist_editPolicy_check_75aae5d5',
            sql`"editPolicy" IN ('everyone', 'invited')`,
          ),
          checkExpression(
            'Playlist_visibility_check_b9e4faaa',
            sql`"visibility" IN ('public', 'private')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'PlaylistMember',
        columns: [
          col('canEdit', 'bool', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('playlistId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('userId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['playlistId', 'userId'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'PlaylistTrack',
        columns: [
          col('addedById', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('playlistId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('position', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('trackId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression('playlist_track_position_positive_f43e8efc', sql`"position" >= 0`),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'RefreshToken',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('expiresAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('revokedAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('tokenHash', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('userAgent', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('userId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'Track',
        columns: [
          col('album', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('artist', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('coverUrl', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('durationMs', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('externalId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('previewUrl', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('source', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('title', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression('Track_source_check_98fd10cd', sql`"source" IN ('deezer', 'spotify')`),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'Vote',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('eventTrackId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('userId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('value', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [
          primaryKey(['eventTrackId', 'userId']),
          checkExpression('vote_value_dd0fdfd3', sql`"value" IN (-1, 1)`),
        ],
      }),
      this.addColumn({
        schema: 'public',
        table: 'User',
        column: col('avatarUrl', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'User',
        column: col('bio', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'User',
        column: col('bioVisibility', 'text', {
          notNull: true,
          default: lit('public'),
          codecRef: { codecId: 'pg/text@1' },
        }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'User',
        column: col('birthDate', 'date', { codecRef: { codecId: 'pg/date-string@1' } }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'User',
        column: col('birthVisibility', 'text', {
          notNull: true,
          default: lit('private'),
          codecRef: { codecId: 'pg/text@1' },
        }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'User',
        column: col('displayName', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'User',
        column: col('emailVerifiedAt', 'timestamptz(3)', {
          codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
        }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'User',
        column: col('musicGenres', 'text[]', {
          notNull: true,
          default: fn(sql`'{}'`),
          codecRef: { codecId: 'pg/text@1', many: true },
        }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'User',
        column: col('musicVisibility', 'text', {
          notNull: true,
          default: lit('friends'),
          codecRef: { codecId: 'pg/text@1' },
        }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'User',
        column: col('passwordHash', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
      this.addUnique({
        schema: 'public',
        table: 'AuthToken',
        constraint: 'AuthToken_tokenHash_key',
        columns: ['tokenHash'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'EventTrack',
        constraint: 'EventTrack_eventId_trackId_key',
        columns: ['eventId', 'trackId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'OAuthAccount',
        constraint: 'OAuthAccount_provider_providerAccountId_key',
        columns: ['provider', 'providerAccountId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'OAuthAccount',
        constraint: 'OAuthAccount_userId_provider_key',
        columns: ['userId', 'provider'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'RefreshToken',
        constraint: 'RefreshToken_tokenHash_key',
        columns: ['tokenHash'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Track',
        constraint: 'Track_source_externalId_key',
        columns: ['source', 'externalId'],
      }),
      this.addCheckConstraint({
        schema: 'public',
        table: 'User',
        constraint: 'User_bioVisibility_check_5a645a94',
        expression: sql`"bioVisibility" IN ('public', 'friends', 'private')`,
      }),
      this.addCheckConstraint({
        schema: 'public',
        table: 'User',
        constraint: 'User_birthVisibility_check_38030a8a',
        expression: sql`"birthVisibility" IN ('public', 'friends', 'private')`,
      }),
      this.addCheckConstraint({
        schema: 'public',
        table: 'User',
        constraint: 'User_musicGenres_elem_not_null_c27776fa',
        expression: sql`array_position("musicGenres", NULL) IS NULL`,
      }),
      this.addCheckConstraint({
        schema: 'public',
        table: 'User',
        constraint: 'User_musicVisibility_check_4cfb4f49',
        expression: sql`"musicVisibility" IN ('public', 'friends', 'private')`,
      }),
      this.createIndex({
        schema: 'public',
        table: 'AuthToken',
        index: 'AuthToken_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Event',
        index: 'Event_ownerId_idx_e2d0c1ef',
        columns: ['ownerId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'EventMember',
        index: 'EventMember_eventId_idx_6a266d47',
        columns: ['eventId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'EventMember',
        index: 'EventMember_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'EventTrack',
        index: 'EventTrack_eventId_idx_6a266d47',
        columns: ['eventId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'EventTrack',
        index: 'EventTrack_eventId_status_score_idx_cb378b8e',
        columns: ['eventId', 'status', 'score'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'EventTrack',
        index: 'EventTrack_proposedById_idx_5c61bc5f',
        columns: ['proposedById'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'EventTrack',
        index: 'EventTrack_trackId_idx_8b560769',
        columns: ['trackId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Friendship',
        index: 'Friendship_addresseeId_idx_d745efab',
        columns: ['addresseeId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Friendship',
        index: 'Friendship_requesterId_idx_a5f4af92',
        columns: ['requesterId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'OAuthAccount',
        index: 'OAuthAccount_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Playlist',
        index: 'Playlist_ownerId_idx_e2d0c1ef',
        columns: ['ownerId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'PlaylistMember',
        index: 'PlaylistMember_playlistId_idx_470a517f',
        columns: ['playlistId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'PlaylistMember',
        index: 'PlaylistMember_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'PlaylistTrack',
        index: 'PlaylistTrack_addedById_idx_e7278b5d',
        columns: ['addedById'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'PlaylistTrack',
        index: 'PlaylistTrack_playlistId_idx_470a517f',
        columns: ['playlistId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'PlaylistTrack',
        index: 'PlaylistTrack_playlistId_position_idx_b321fdb7',
        columns: ['playlistId', 'position'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'PlaylistTrack',
        index: 'PlaylistTrack_trackId_idx_8b560769',
        columns: ['trackId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'RefreshToken',
        index: 'RefreshToken_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Vote',
        index: 'Vote_eventTrackId_idx_b6bb0816',
        columns: ['eventTrackId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Vote',
        index: 'Vote_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'AuthToken',
        foreignKey: {
          name: 'AuthToken_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Event',
        foreignKey: {
          name: 'Event_ownerId_fkey',
          columns: ['ownerId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'EventMember',
        foreignKey: {
          name: 'EventMember_eventId_fkey',
          columns: ['eventId'],
          references: { schema: 'public', table: 'Event', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'EventMember',
        foreignKey: {
          name: 'EventMember_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'EventTrack',
        foreignKey: {
          name: 'EventTrack_eventId_fkey',
          columns: ['eventId'],
          references: { schema: 'public', table: 'Event', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'EventTrack',
        foreignKey: {
          name: 'EventTrack_proposedById_fkey',
          columns: ['proposedById'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
          onDelete: 'setNull',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'EventTrack',
        foreignKey: {
          name: 'EventTrack_trackId_fkey',
          columns: ['trackId'],
          references: { schema: 'public', table: 'Track', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Friendship',
        foreignKey: {
          name: 'Friendship_addresseeId_fkey',
          columns: ['addresseeId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Friendship',
        foreignKey: {
          name: 'Friendship_requesterId_fkey',
          columns: ['requesterId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'OAuthAccount',
        foreignKey: {
          name: 'OAuthAccount_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Playlist',
        foreignKey: {
          name: 'Playlist_ownerId_fkey',
          columns: ['ownerId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'PlaylistMember',
        foreignKey: {
          name: 'PlaylistMember_playlistId_fkey',
          columns: ['playlistId'],
          references: { schema: 'public', table: 'Playlist', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'PlaylistMember',
        foreignKey: {
          name: 'PlaylistMember_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'PlaylistTrack',
        foreignKey: {
          name: 'PlaylistTrack_addedById_fkey',
          columns: ['addedById'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
          onDelete: 'setNull',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'PlaylistTrack',
        foreignKey: {
          name: 'PlaylistTrack_playlistId_fkey',
          columns: ['playlistId'],
          references: { schema: 'public', table: 'Playlist', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'PlaylistTrack',
        foreignKey: {
          name: 'PlaylistTrack_trackId_fkey',
          columns: ['trackId'],
          references: { schema: 'public', table: 'Track', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'RefreshToken',
        foreignKey: {
          name: 'RefreshToken_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Vote',
        foreignKey: {
          name: 'Vote_eventTrackId_fkey',
          columns: ['eventTrackId'],
          references: { schema: 'public', table: 'EventTrack', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Vote',
        foreignKey: {
          name: 'Vote_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
