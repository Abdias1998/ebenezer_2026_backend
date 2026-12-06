import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type EventDocument = HydratedDocument<Event>;

export enum EventStatus {
  DRAFT = 'draft',
  PUBLISHED = 'published',
  ONGOING = 'ongoing',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

@Schema({ timestamps: true })
export class Event {
  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ trim: true })
  theme?: string;

  @Prop({ trim: true })
  description?: string;

  @Prop({ required: true })
  startDate: Date;

  @Prop({ required: true })
  endDate: Date;

  @Prop({ trim: true })
  location?: string;

  /**
   * Rythme d'un événement récurrent (ex. « Tous les vendredis »), affiché
   * à la place de la date de début dans l'e-mail du billet.
   */
  @Prop({ trim: true })
  scheduleLabel?: string;

  @Prop()
  logo?: string;

  @Prop()
  image?: string;

  @Prop({ trim: true })
  registrationPrefix?: string;

  @Prop({ default: 0 })
  totalSlots: number;

  /**
   * Frais d'inscription en FCFA. Quand il est renseigné, le serveur refuse
   * un paiement d'un montant inférieur, quel que soit le montant annoncé
   * par le client.
   */
  @Prop({ min: 0 })
  price?: number;

  /** Inscription gratuite : le billet est confirmé sans paiement. */
  @Prop({ default: false })
  isFree: boolean;

  /**
   * Un seul pointage par inscription sur toute la durée de l'événement
   * (ex. camp de nuit qui passe minuit), au lieu d'un pointage par jour.
   */
  @Prop({ default: false })
  singleCheckIn: boolean;

  /**
   * Inscriptions ouvertes sur le site public. Passé à false depuis le
   * tableau de bord admin, le formulaire est remplacé par un message
   * « inscriptions closes » et le serveur refuse les nouvelles inscriptions.
   */
  @Prop({ default: true })
  registrationOpen: boolean;

  @Prop({ type: String, enum: EventStatus, default: EventStatus.DRAFT })
  status: EventStatus;
}

export const EventSchema = SchemaFactory.createForClass(Event);
