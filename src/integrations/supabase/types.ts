export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      admins: {
        Row: {
          criado_em: string
          telefone: string
          totp_ativo: boolean
          totp_segredo_cifrado: string | null
        }
        ComputedFields: never
        Insert: {
          criado_em?: string
          telefone: string
          totp_ativo?: boolean
          totp_segredo_cifrado?: string | null
        }
        Update: {
          criado_em?: string
          telefone?: string
          totp_ativo?: boolean
          totp_segredo_cifrado?: string | null
        }
        Relationships: []
      }
      auditoria: {
        Row: {
          acao: string
          alvo: string | null
          ator: string
          criado_em: string
          detalhes: NonNullable<Json>
          id: string
        }
        ComputedFields: never
        Insert: {
          acao: string
          alvo?: string | null
          ator: string
          criado_em?: string
          detalhes?: NonNullable<Json>
          id?: string
        }
        Update: {
          acao?: string
          alvo?: string | null
          ator?: string
          criado_em?: string
          detalhes?: NonNullable<Json>
          id?: string
        }
        Relationships: []
      }
      bots: {
        Row: {
          capacidade: number
          conectado: boolean
          criado_em: string
          id: string
          info: NonNullable<Json>
          nome: string
          numero: string | null
          pausado: boolean
          segredo_cifrado: string
          tipo: string
          ultima_batida: string | null
        }
        ComputedFields: never
        Insert: {
          capacidade?: number
          conectado?: boolean
          criado_em?: string
          id?: string
          info?: NonNullable<Json>
          nome: string
          numero?: string | null
          pausado?: boolean
          segredo_cifrado: string
          tipo: string
          ultima_batida?: string | null
        }
        Update: {
          capacidade?: number
          conectado?: boolean
          criado_em?: string
          id?: string
          info?: NonNullable<Json>
          nome?: string
          numero?: string | null
          pausado?: boolean
          segredo_cifrado?: string
          tipo?: string
          ultima_batida?: string | null
        }
        Relationships: []
      }
      codigos_verificacao: {
        Row: {
          criado_em: string
          entregue: boolean
          expira_em: string
          hash: string
          id: string
          ip: string | null
          telefone: string
          tentativas: number
        }
        ComputedFields: never
        Insert: {
          criado_em?: string
          entregue?: boolean
          expira_em: string
          hash: string
          id?: string
          ip?: string | null
          telefone: string
          tentativas?: number
        }
        Update: {
          criado_em?: string
          entregue?: boolean
          expira_em?: string
          hash?: string
          id?: string
          ip?: string | null
          telefone?: string
          tentativas?: number
        }
        Relationships: []
      }
      configuracoes: {
        Row: {
          atualizado_em: string
          chave: string
          valor: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string
          chave: string
          valor: NonNullable<Json>
        }
        Update: {
          atualizado_em?: string
          chave?: string
          valor?: NonNullable<Json>
        }
        Relationships: []
      }
      grupos: {
        Row: {
          ativado_em: string | null
          aviso_enviado: boolean
          bot_id: string | null
          codigo_convite: string
          criado_em: string
          id: string
          jid: string | null
          link: string
          motivo: string | null
          nome: string | null
          participantes: number | null
          status: string
          usuario_id: string
          vence_em: string | null
        }
        ComputedFields: never
        Insert: {
          ativado_em?: string | null
          aviso_enviado?: boolean
          bot_id?: string | null
          codigo_convite: string
          criado_em?: string
          id?: string
          jid?: string | null
          link: string
          motivo?: string | null
          nome?: string | null
          participantes?: number | null
          status?: string
          usuario_id: string
          vence_em?: string | null
        }
        Update: {
          ativado_em?: string | null
          aviso_enviado?: boolean
          bot_id?: string | null
          codigo_convite?: string
          criado_em?: string
          id?: string
          jid?: string | null
          link?: string
          motivo?: string | null
          nome?: string | null
          participantes?: number | null
          status?: string
          usuario_id?: string
          vence_em?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "grupos_bot_id_fkey"
            columns: ["bot_id"]
            isOneToOne: false
            referencedRelation: "bots"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "grupos_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
      grupos_banidos: {
        Row: {
          codigo_convite: string | null
          criado_em: string
          id: string
          jid: string | null
          motivo: string | null
          telefone: string | null
        }
        ComputedFields: never
        Insert: {
          codigo_convite?: string | null
          criado_em?: string
          id?: string
          jid?: string | null
          motivo?: string | null
          telefone?: string | null
        }
        Update: {
          codigo_convite?: string | null
          criado_em?: string
          id?: string
          jid?: string | null
          motivo?: string | null
          telefone?: string | null
        }
        Relationships: []
      }
      ordens: {
        Row: {
          bot_id: string
          criado_em: string
          enviada_em: string | null
          id: string
          payload: NonNullable<Json>
          resultado: Json | null
          status: string
          tentativas: number
          tipo: string
        }
        ComputedFields: never
        Insert: {
          bot_id: string
          criado_em?: string
          enviada_em?: string | null
          id?: string
          payload?: NonNullable<Json>
          resultado?: Json | null
          status?: string
          tentativas?: number
          tipo: string
        }
        Update: {
          bot_id?: string
          criado_em?: string
          enviada_em?: string | null
          id?: string
          payload?: NonNullable<Json>
          resultado?: Json | null
          status?: string
          tentativas?: number
          tipo?: string
        }
        Relationships: [
          {
            foreignKeyName: "ordens_bot_id_fkey"
            columns: ["bot_id"]
            isOneToOne: false
            referencedRelation: "bots"
            referencedColumns: ["id"]
          },
        ]
      }
      renovacoes: {
        Row: {
          criado_em: string
          grupo_id: string
          id: string
          vence_antes: string | null
          vence_depois: string
        }
        ComputedFields: never
        Insert: {
          criado_em?: string
          grupo_id: string
          id?: string
          vence_antes?: string | null
          vence_depois: string
        }
        Update: {
          criado_em?: string
          grupo_id?: string
          id?: string
          vence_antes?: string | null
          vence_depois?: string
        }
        Relationships: [
          {
            foreignKeyName: "renovacoes_grupo_id_fkey"
            columns: ["grupo_id"]
            isOneToOne: false
            referencedRelation: "grupos"
            referencedColumns: ["id"]
          },
        ]
      }
      sessoes: {
        Row: {
          admin: boolean
          criado_em: string
          csrf: string
          expira_em: string
          id: string
          token_hash: string
          usuario_id: string
        }
        ComputedFields: never
        Insert: {
          admin?: boolean
          criado_em?: string
          csrf: string
          expira_em: string
          id?: string
          token_hash: string
          usuario_id: string
        }
        Update: {
          admin?: boolean
          criado_em?: string
          csrf?: string
          expira_em?: string
          id?: string
          token_hash?: string
          usuario_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "sessoes_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "usuarios"
            referencedColumns: ["id"]
          },
        ]
      }
      usuarios: {
        Row: {
          banido: boolean
          criado_em: string
          id: string
          telefone: string
        }
        ComputedFields: never
        Insert: {
          banido?: boolean
          criado_em?: string
          id?: string
          telefone: string
        }
        Update: {
          banido?: boolean
          criado_em?: string
          id?: string
          telefone?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
