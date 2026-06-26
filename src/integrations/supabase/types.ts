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
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      accountability_partnerships: {
        Row: {
          created_at: string
          id: string
          share_progress: boolean | null
          status: string
          topic_id: string | null
          updated_at: string
          user_id_1: string
          user_id_2: string
        }
        Insert: {
          created_at?: string
          id?: string
          share_progress?: boolean | null
          status?: string
          topic_id?: string | null
          updated_at?: string
          user_id_1: string
          user_id_2: string
        }
        Update: {
          created_at?: string
          id?: string
          share_progress?: boolean | null
          status?: string
          topic_id?: string | null
          updated_at?: string
          user_id_1?: string
          user_id_2?: string
        }
        Relationships: [
          {
            foreignKeyName: "accountability_partnerships_topic_id_fkey"
            columns: ["topic_id"]
            isOneToOne: false
            referencedRelation: "devotional_topics"
            referencedColumns: ["id"]
          },
        ]
      }
      activity_categories: {
        Row: {
          color: string
          created_at: string
          description: string | null
          icon: string
          id: string
          name: string
          slug: string
        }
        Insert: {
          color: string
          created_at?: string
          description?: string | null
          icon: string
          id?: string
          name: string
          slug: string
        }
        Update: {
          color?: string
          created_at?: string
          description?: string | null
          icon?: string
          id?: string
          name?: string
          slug?: string
        }
        Relationships: []
      }
      ad_campaigns: {
        Row: {
          ad_format: string
          advertiser_id: string
          clicks_count: number | null
          created_at: string | null
          daily_budget: number | null
          demographic_targeting: Json | null
          description: string | null
          end_date: string | null
          geographic_targeting: Json | null
          headline: string
          id: string
          image_url: string | null
          impressions_count: number | null
          name: string
          platform_sections: string[] | null
          rejection_reason: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          start_date: string | null
          status: string
          target_url: string
          total_budget: number | null
          total_spent: number | null
          updated_at: string | null
        }
        Insert: {
          ad_format: string
          advertiser_id: string
          clicks_count?: number | null
          created_at?: string | null
          daily_budget?: number | null
          demographic_targeting?: Json | null
          description?: string | null
          end_date?: string | null
          geographic_targeting?: Json | null
          headline: string
          id?: string
          image_url?: string | null
          impressions_count?: number | null
          name: string
          platform_sections?: string[] | null
          rejection_reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          start_date?: string | null
          status?: string
          target_url: string
          total_budget?: number | null
          total_spent?: number | null
          updated_at?: string | null
        }
        Update: {
          ad_format?: string
          advertiser_id?: string
          clicks_count?: number | null
          created_at?: string | null
          daily_budget?: number | null
          demographic_targeting?: Json | null
          description?: string | null
          end_date?: string | null
          geographic_targeting?: Json | null
          headline?: string
          id?: string
          image_url?: string | null
          impressions_count?: number | null
          name?: string
          platform_sections?: string[] | null
          rejection_reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          start_date?: string | null
          status?: string
          target_url?: string
          total_budget?: number | null
          total_spent?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ad_campaigns_advertiser_id_fkey"
            columns: ["advertiser_id"]
            isOneToOne: false
            referencedRelation: "advertisers"
            referencedColumns: ["id"]
          },
        ]
      }
      ad_clicks: {
        Row: {
          banner_id: string
          campaign_id: string | null
          clicked_at: string | null
          id: string
          placement: string
          session_id: string | null
          user_id: string | null
          zone_id: string
        }
        Insert: {
          banner_id: string
          campaign_id?: string | null
          clicked_at?: string | null
          id?: string
          placement: string
          session_id?: string | null
          user_id?: string | null
          zone_id: string
        }
        Update: {
          banner_id?: string
          campaign_id?: string | null
          clicked_at?: string | null
          id?: string
          placement?: string
          session_id?: string | null
          user_id?: string | null
          zone_id?: string
        }
        Relationships: []
      }
      ad_creative_assets: {
        Row: {
          asset_type: string
          campaign_id: string
          created_at: string | null
          file_size: number | null
          file_url: string
          height: number | null
          id: string
          width: number | null
        }
        Insert: {
          asset_type: string
          campaign_id: string
          created_at?: string | null
          file_size?: number | null
          file_url: string
          height?: number | null
          id?: string
          width?: number | null
        }
        Update: {
          asset_type?: string
          campaign_id?: string
          created_at?: string | null
          file_size?: number | null
          file_url?: string
          height?: number | null
          id?: string
          width?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "ad_creative_assets_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "ad_campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      ad_impressions: {
        Row: {
          banner_id: string
          campaign_id: string | null
          context: Json | null
          created_at: string | null
          id: string
          location: Json | null
          placement: string
          zone_id: string
        }
        Insert: {
          banner_id: string
          campaign_id?: string | null
          context?: Json | null
          created_at?: string | null
          id?: string
          location?: Json | null
          placement: string
          zone_id: string
        }
        Update: {
          banner_id?: string
          campaign_id?: string | null
          context?: Json | null
          created_at?: string | null
          id?: string
          location?: Json | null
          placement?: string
          zone_id?: string
        }
        Relationships: []
      }
      ad_views: {
        Row: {
          banner_id: string
          campaign_id: string | null
          id: string
          placement: string
          session_id: string | null
          user_id: string | null
          viewed_at: string | null
          zone_id: string
        }
        Insert: {
          banner_id: string
          campaign_id?: string | null
          id?: string
          placement: string
          session_id?: string | null
          user_id?: string | null
          viewed_at?: string | null
          zone_id: string
        }
        Update: {
          banner_id?: string
          campaign_id?: string | null
          id?: string
          placement?: string
          session_id?: string | null
          user_id?: string | null
          viewed_at?: string | null
          zone_id?: string
        }
        Relationships: []
      }
      advertisers: {
        Row: {
          company_name: string
          contact_email: string
          created_at: string | null
          id: string
          updated_at: string | null
          user_id: string
          verified: boolean | null
          website: string | null
        }
        Insert: {
          company_name: string
          contact_email: string
          created_at?: string | null
          id?: string
          updated_at?: string | null
          user_id: string
          verified?: boolean | null
          website?: string | null
        }
        Update: {
          company_name?: string
          contact_email?: string
          created_at?: string | null
          id?: string
          updated_at?: string | null
          user_id?: string
          verified?: boolean | null
          website?: string | null
        }
        Relationships: []
      }
      ai_check_ins: {
        Row: {
          ai_response_suggestion: string | null
          created_at: string | null
          id: string
          mood_rating: number | null
          note: string | null
          user_id: string
        }
        Insert: {
          ai_response_suggestion?: string | null
          created_at?: string | null
          id?: string
          mood_rating?: number | null
          note?: string | null
          user_id: string
        }
        Update: {
          ai_response_suggestion?: string | null
          created_at?: string | null
          id?: string
          mood_rating?: number | null
          note?: string | null
          user_id?: string
        }
        Relationships: []
      }
      ai_conversations: {
        Row: {
          created_at: string | null
          id: string
          messages: Json
          updated_at: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          messages?: Json
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          messages?: Json
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      ai_nudges: {
        Row: {
          acted_on_at: string | null
          context: Json | null
          created_at: string | null
          expires_at: string | null
          id: string
          message: string
          nudge_type: string
          status: string | null
          target_content_id: string | null
          target_user_id: string | null
          user_id: string
        }
        Insert: {
          acted_on_at?: string | null
          context?: Json | null
          created_at?: string | null
          expires_at?: string | null
          id?: string
          message: string
          nudge_type: string
          status?: string | null
          target_content_id?: string | null
          target_user_id?: string | null
          user_id: string
        }
        Update: {
          acted_on_at?: string | null
          context?: Json | null
          created_at?: string | null
          expires_at?: string | null
          id?: string
          message?: string
          nudge_type?: string
          status?: string | null
          target_content_id?: string | null
          target_user_id?: string | null
          user_id?: string
        }
        Relationships: []
      }
      article_comments: {
        Row: {
          article_id: string
          content: string
          created_at: string
          id: string
          parent_id: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          article_id: string
          content: string
          created_at?: string
          id?: string
          parent_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          article_id?: string
          content?: string
          created_at?: string
          id?: string
          parent_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "article_comments_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "articles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "article_comments_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "article_comments"
            referencedColumns: ["id"]
          },
        ]
      }
      article_likes: {
        Row: {
          article_id: string
          created_at: string
          id: string
          user_id: string
        }
        Insert: {
          article_id: string
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          article_id?: string
          created_at?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "article_likes_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "articles"
            referencedColumns: ["id"]
          },
        ]
      }
      article_views: {
        Row: {
          article_id: string
          created_at: string
          id: string
          referrer: string | null
          session_id: string | null
          user_agent: string | null
          user_id: string | null
        }
        Insert: {
          article_id: string
          created_at?: string
          id?: string
          referrer?: string | null
          session_id?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          article_id?: string
          created_at?: string
          id?: string
          referrer?: string | null
          session_id?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "article_views_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "articles"
            referencedColumns: ["id"]
          },
        ]
      }
      articles: {
        Row: {
          comment_count: number | null
          content: Json
          cover_image_url: string | null
          created_at: string
          excerpt: string | null
          id: string
          is_published: boolean | null
          like_count: number | null
          published_at: string | null
          reading_time_minutes: number | null
          series_id: string | null
          series_order: number | null
          slug: string
          tags: string[] | null
          title: string
          updated_at: string
          user_id: string
          view_count: number | null
        }
        Insert: {
          comment_count?: number | null
          content?: Json
          cover_image_url?: string | null
          created_at?: string
          excerpt?: string | null
          id?: string
          is_published?: boolean | null
          like_count?: number | null
          published_at?: string | null
          reading_time_minutes?: number | null
          series_id?: string | null
          series_order?: number | null
          slug: string
          tags?: string[] | null
          title: string
          updated_at?: string
          user_id: string
          view_count?: number | null
        }
        Update: {
          comment_count?: number | null
          content?: Json
          cover_image_url?: string | null
          created_at?: string
          excerpt?: string | null
          id?: string
          is_published?: boolean | null
          like_count?: number | null
          published_at?: string | null
          reading_time_minutes?: number | null
          series_id?: string | null
          series_order?: number | null
          slug?: string
          tags?: string[] | null
          title?: string
          updated_at?: string
          user_id?: string
          view_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "articles_series_id_fkey"
            columns: ["series_id"]
            isOneToOne: false
            referencedRelation: "content_series"
            referencedColumns: ["id"]
          },
        ]
      }
      badges: {
        Row: {
          category: string
          created_at: string
          criteria: Json
          description: string
          icon: string
          id: string
          name: string
          rarity: string | null
        }
        Insert: {
          category: string
          created_at?: string
          criteria: Json
          description: string
          icon: string
          id?: string
          name: string
          rarity?: string | null
        }
        Update: {
          category?: string
          created_at?: string
          criteria?: Json
          description?: string
          icon?: string
          id?: string
          name?: string
          rarity?: string | null
        }
        Relationships: []
      }
      ballot_audit_log: {
        Row: {
          action: string
          ballot_id: string
          details: Json | null
          id: string
          performed_by: string | null
          timestamp: string
        }
        Insert: {
          action: string
          ballot_id: string
          details?: Json | null
          id?: string
          performed_by?: string | null
          timestamp?: string
        }
        Update: {
          action?: string
          ballot_id?: string
          details?: Json | null
          id?: string
          performed_by?: string | null
          timestamp?: string
        }
        Relationships: [
          {
            foreignKeyName: "ballot_audit_log_ballot_id_fkey"
            columns: ["ballot_id"]
            isOneToOne: false
            referencedRelation: "ballots"
            referencedColumns: ["id"]
          },
        ]
      }
      ballot_discussions: {
        Row: {
          ballot_id: string
          content: string
          created_at: string
          id: string
          updated_at: string
          user_id: string
        }
        Insert: {
          ballot_id: string
          content: string
          created_at?: string
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          ballot_id?: string
          content?: string
          created_at?: string
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ballot_discussions_ballot_id_fkey"
            columns: ["ballot_id"]
            isOneToOne: false
            referencedRelation: "ballots"
            referencedColumns: ["id"]
          },
        ]
      }
      ballots: {
        Row: {
          allow_discussion: boolean
          close_date: string | null
          created_at: string
          creator_id: string
          description: string
          group_id: string | null
          id: string
          is_anonymous: boolean
          open_date: string | null
          options: Json
          require_id_verification: boolean
          show_live_results: boolean
          status: Database["public"]["Enums"]["ballot_status"]
          title: string
          updated_at: string
          vote_type: Database["public"]["Enums"]["vote_type"]
        }
        Insert: {
          allow_discussion?: boolean
          close_date?: string | null
          created_at?: string
          creator_id: string
          description: string
          group_id?: string | null
          id?: string
          is_anonymous?: boolean
          open_date?: string | null
          options: Json
          require_id_verification?: boolean
          show_live_results?: boolean
          status?: Database["public"]["Enums"]["ballot_status"]
          title: string
          updated_at?: string
          vote_type?: Database["public"]["Enums"]["vote_type"]
        }
        Update: {
          allow_discussion?: boolean
          close_date?: string | null
          created_at?: string
          creator_id?: string
          description?: string
          group_id?: string | null
          id?: string
          is_anonymous?: boolean
          open_date?: string | null
          options?: Json
          require_id_verification?: boolean
          show_live_results?: boolean
          status?: Database["public"]["Enums"]["ballot_status"]
          title?: string
          updated_at?: string
          vote_type?: Database["public"]["Enums"]["vote_type"]
        }
        Relationships: [
          {
            foreignKeyName: "ballots_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "chat_groups"
            referencedColumns: ["id"]
          },
        ]
      }
      bible_notes: {
        Row: {
          created_at: string
          highlight_color: string | null
          id: string
          note_text: string | null
          updated_at: string
          user_id: string
          verse_reference: string
        }
        Insert: {
          created_at?: string
          highlight_color?: string | null
          id?: string
          note_text?: string | null
          updated_at?: string
          user_id: string
          verse_reference: string
        }
        Update: {
          created_at?: string
          highlight_color?: string | null
          id?: string
          note_text?: string | null
          updated_at?: string
          user_id?: string
          verse_reference?: string
        }
        Relationships: []
      }
      blocked_users: {
        Row: {
          blocked_id: string
          blocker_id: string
          created_at: string | null
          id: string
          reason: string | null
        }
        Insert: {
          blocked_id: string
          blocker_id: string
          created_at?: string | null
          id?: string
          reason?: string | null
        }
        Update: {
          blocked_id?: string
          blocker_id?: string
          created_at?: string | null
          id?: string
          reason?: string | null
        }
        Relationships: []
      }
      bookings: {
        Row: {
          created_at: string | null
          duration_minutes: number
          id: string
          instructor_id: string
          notes: string | null
          session_date: string
          status: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          duration_minutes: number
          id?: string
          instructor_id: string
          notes?: string | null
          session_date: string
          status?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          duration_minutes?: number
          id?: string
          instructor_id?: string
          notes?: string | null
          session_date?: string
          status?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "bookings_instructor_id_fkey"
            columns: ["instructor_id"]
            isOneToOne: false
            referencedRelation: "instructors"
            referencedColumns: ["id"]
          },
        ]
      }
      burnout_assessments: {
        Row: {
          acknowledged_at: string | null
          ai_recommendation: string | null
          assessment_date: string | null
          contributing_factors: Json | null
          created_at: string | null
          id: string
          risk_level: string
          user_acknowledged: boolean | null
          user_id: string
        }
        Insert: {
          acknowledged_at?: string | null
          ai_recommendation?: string | null
          assessment_date?: string | null
          contributing_factors?: Json | null
          created_at?: string | null
          id?: string
          risk_level: string
          user_acknowledged?: boolean | null
          user_id: string
        }
        Update: {
          acknowledged_at?: string | null
          ai_recommendation?: string | null
          assessment_date?: string | null
          contributing_factors?: Json | null
          created_at?: string | null
          id?: string
          risk_level?: string
          user_acknowledged?: boolean | null
          user_id?: string
        }
        Relationships: []
      }
      calendar_integrations: {
        Row: {
          burnout_detection_enabled: boolean | null
          created_at: string | null
          id: string
          last_sync_at: string | null
          meeting_density_threshold: number | null
          oauth_tokens: Json | null
          provider: string
          sync_enabled: boolean | null
          sync_frequency_hours: number | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          burnout_detection_enabled?: boolean | null
          created_at?: string | null
          id?: string
          last_sync_at?: string | null
          meeting_density_threshold?: number | null
          oauth_tokens?: Json | null
          provider: string
          sync_enabled?: boolean | null
          sync_frequency_hours?: number | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          burnout_detection_enabled?: boolean | null
          created_at?: string | null
          id?: string
          last_sync_at?: string | null
          meeting_density_threshold?: number | null
          oauth_tokens?: Json | null
          provider?: string
          sync_enabled?: boolean | null
          sync_frequency_hours?: number | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      calls: {
        Row: {
          duration_seconds: number | null
          ended_at: string | null
          id: string
          initiator_id: string
          participants: Json
          started_at: string | null
          type: string
        }
        Insert: {
          duration_seconds?: number | null
          ended_at?: string | null
          id?: string
          initiator_id: string
          participants?: Json
          started_at?: string | null
          type: string
        }
        Update: {
          duration_seconds?: number | null
          ended_at?: string | null
          id?: string
          initiator_id?: string
          participants?: Json
          started_at?: string | null
          type?: string
        }
        Relationships: []
      }
      campaign_updates: {
        Row: {
          campaign_id: string
          content: string
          created_at: string
          id: string
          media_urls: Json | null
        }
        Insert: {
          campaign_id: string
          content: string
          created_at?: string
          id?: string
          media_urls?: Json | null
        }
        Update: {
          campaign_id?: string
          content?: string
          created_at?: string
          id?: string
          media_urls?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "campaign_updates_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "donation_campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      cart_items: {
        Row: {
          created_at: string
          id: string
          product_id: string | null
          quantity: number
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          product_id?: string | null
          quantity?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          product_id?: string | null
          quantity?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "cart_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      categories: {
        Row: {
          created_at: string
          description: string | null
          id: string
          image_url: string | null
          name: string
          slug: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string | null
          name: string
          slug: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string | null
          name?: string
          slug?: string
        }
        Relationships: []
      }
      category_selections: {
        Row: {
          category: string
          created_at: string | null
          id: string
          subcategory: string | null
          user_id: string
        }
        Insert: {
          category: string
          created_at?: string | null
          id?: string
          subcategory?: string | null
          user_id: string
        }
        Update: {
          category?: string
          created_at?: string | null
          id?: string
          subcategory?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "category_selections_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      channel_subscriptions: {
        Row: {
          channel_id: string
          created_at: string | null
          id: string
          notifications_enabled: boolean | null
          subscriber_id: string
        }
        Insert: {
          channel_id: string
          created_at?: string | null
          id?: string
          notifications_enabled?: boolean | null
          subscriber_id: string
        }
        Update: {
          channel_id?: string
          created_at?: string | null
          id?: string
          notifications_enabled?: boolean | null
          subscriber_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "channel_subscriptions_channel_id_fkey"
            columns: ["channel_id"]
            isOneToOne: false
            referencedRelation: "video_channels"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_groups: {
        Row: {
          created_at: string | null
          created_by: string
          id: string
          name: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          created_by: string
          id?: string
          name: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          created_by?: string
          id?: string
          name?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      chat_messages: {
        Row: {
          created_at: string | null
          flagged: boolean | null
          id: string
          message: string
          sender_id: string
          session_id: string
        }
        Insert: {
          created_at?: string | null
          flagged?: boolean | null
          id?: string
          message: string
          sender_id: string
          session_id: string
        }
        Update: {
          created_at?: string | null
          flagged?: boolean | null
          id?: string
          message?: string
          sender_id?: string
          session_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_messages_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "chat_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_reports: {
        Row: {
          created_at: string | null
          description: string | null
          id: string
          reason: string
          reported_id: string
          reporter_id: string
          reviewed_at: string | null
          reviewed_by: string | null
          session_id: string | null
          status: Database["public"]["Enums"]["report_status"] | null
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: string
          reason: string
          reported_id: string
          reporter_id: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          session_id?: string | null
          status?: Database["public"]["Enums"]["report_status"] | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: string
          reason?: string
          reported_id?: string
          reporter_id?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          session_id?: string | null
          status?: Database["public"]["Enums"]["report_status"] | null
        }
        Relationships: [
          {
            foreignKeyName: "chat_reports_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "chat_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_sessions: {
        Row: {
          ended_at: string | null
          id: string
          is_active: boolean | null
          mode: Database["public"]["Enums"]["chat_mode"]
          started_at: string | null
          user1_id: string
          user2_id: string
        }
        Insert: {
          ended_at?: string | null
          id?: string
          is_active?: boolean | null
          mode?: Database["public"]["Enums"]["chat_mode"]
          started_at?: string | null
          user1_id: string
          user2_id: string
        }
        Update: {
          ended_at?: string | null
          id?: string
          is_active?: boolean | null
          mode?: Database["public"]["Enums"]["chat_mode"]
          started_at?: string | null
          user1_id?: string
          user2_id?: string
        }
        Relationships: []
      }
      community_posts: {
        Row: {
          content: string
          created_at: string | null
          doctrine: string | null
          id: string
          is_anonymous: boolean | null
          title: string
          user_id: string
        }
        Insert: {
          content: string
          created_at?: string | null
          doctrine?: string | null
          id?: string
          is_anonymous?: boolean | null
          title: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string | null
          doctrine?: string | null
          id?: string
          is_anonymous?: boolean | null
          title?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "community_posts_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      conference_rooms: {
        Row: {
          ended_at: string | null
          host_id: string
          id: string
          max_participants: number | null
          name: string
          participants: Json | null
          password: string | null
          recording_enabled: boolean | null
          started_at: string | null
        }
        Insert: {
          ended_at?: string | null
          host_id: string
          id?: string
          max_participants?: number | null
          name: string
          participants?: Json | null
          password?: string | null
          recording_enabled?: boolean | null
          started_at?: string | null
        }
        Update: {
          ended_at?: string | null
          host_id?: string
          id?: string
          max_participants?: number | null
          name?: string
          participants?: Json | null
          password?: string | null
          recording_enabled?: boolean | null
          started_at?: string | null
        }
        Relationships: []
      }
      connections: {
        Row: {
          created_at: string
          follower_id: string
          following_id: string
          id: string
          status: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          follower_id: string
          following_id: string
          id?: string
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          follower_id?: string
          following_id?: string
          id?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      content_bank: {
        Row: {
          content_id: string
          created_at: string
          normalized_text: string
          source: string
          status: string
          updated_at: string
          version: number
        }
        Insert: {
          content_id?: string
          created_at?: string
          normalized_text: string
          source: string
          status?: string
          updated_at?: string
          version?: number
        }
        Update: {
          content_id?: string
          created_at?: string
          normalized_text?: string
          source?: string
          status?: string
          updated_at?: string
          version?: number
        }
        Relationships: []
      }
      content_library: {
        Row: {
          chunk_order: number | null
          created_at: string
          demographic_age_group: string | null
          demographic_doctrine: string | null
          demographic_key: string | null
          demographic_maturity_level: number | null
          id: string
          original_content: string
          processing_status: string | null
          refined_content: string | null
          section_title: string | null
          source_document: string
          updated_at: string
        }
        Insert: {
          chunk_order?: number | null
          created_at?: string
          demographic_age_group?: string | null
          demographic_doctrine?: string | null
          demographic_key?: string | null
          demographic_maturity_level?: number | null
          id?: string
          original_content: string
          processing_status?: string | null
          refined_content?: string | null
          section_title?: string | null
          source_document: string
          updated_at?: string
        }
        Update: {
          chunk_order?: number | null
          created_at?: string
          demographic_age_group?: string | null
          demographic_doctrine?: string | null
          demographic_key?: string | null
          demographic_maturity_level?: number | null
          id?: string
          original_content?: string
          processing_status?: string | null
          refined_content?: string | null
          section_title?: string | null
          source_document?: string
          updated_at?: string
        }
        Relationships: []
      }
      content_preferences: {
        Row: {
          action: string | null
          applies_to: string[] | null
          context_notes: string | null
          created_at: string | null
          id: string
          is_active: boolean | null
          preference_type: string
          preference_value: string
          updated_at: string | null
          user_id: string
        }
        Insert: {
          action?: string | null
          applies_to?: string[] | null
          context_notes?: string | null
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          preference_type: string
          preference_value: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          action?: string | null
          applies_to?: string[] | null
          context_notes?: string | null
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          preference_type?: string
          preference_value?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      content_series: {
        Row: {
          article_count: number | null
          cover_image_url: string | null
          created_at: string
          description: string | null
          id: string
          is_published: boolean | null
          slug: string
          title: string
          total_views: number | null
          updated_at: string
          user_id: string
        }
        Insert: {
          article_count?: number | null
          cover_image_url?: string | null
          created_at?: string
          description?: string | null
          id?: string
          is_published?: boolean | null
          slug: string
          title: string
          total_views?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          article_count?: number | null
          cover_image_url?: string | null
          created_at?: string
          description?: string | null
          id?: string
          is_published?: boolean | null
          slug?: string
          title?: string
          total_views?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      crisis_events: {
        Row: {
          content_preview: string
          created_at: string | null
          detected_keywords: string[] | null
          emotional_event_id: string | null
          id: string
          moderator_id: string | null
          moderator_notified: boolean | null
          resolution_notes: string | null
          resolved_at: string | null
          user_contacted: boolean | null
          user_id: string
        }
        Insert: {
          content_preview: string
          created_at?: string | null
          detected_keywords?: string[] | null
          emotional_event_id?: string | null
          id?: string
          moderator_id?: string | null
          moderator_notified?: boolean | null
          resolution_notes?: string | null
          resolved_at?: string | null
          user_contacted?: boolean | null
          user_id: string
        }
        Update: {
          content_preview?: string
          created_at?: string | null
          detected_keywords?: string[] | null
          emotional_event_id?: string | null
          id?: string
          moderator_id?: string | null
          moderator_notified?: boolean | null
          resolution_notes?: string | null
          resolved_at?: string | null
          user_contacted?: boolean | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "crisis_events_emotional_event_id_fkey"
            columns: ["emotional_event_id"]
            isOneToOne: false
            referencedRelation: "emotional_events"
            referencedColumns: ["id"]
          },
        ]
      }
      devotional_progress: {
        Row: {
          completed: boolean | null
          completed_at: string | null
          created_at: string
          devotional_id: string | null
          id: string
          notes: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          completed?: boolean | null
          completed_at?: string | null
          created_at?: string
          devotional_id?: string | null
          id?: string
          notes?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          completed?: boolean | null
          completed_at?: string | null
          created_at?: string
          devotional_id?: string | null
          id?: string
          notes?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "devotional_progress_devotional_id_fkey"
            columns: ["devotional_id"]
            isOneToOne: false
            referencedRelation: "devotionals"
            referencedColumns: ["id"]
          },
        ]
      }
      devotional_topics: {
        Row: {
          bible_verses: Json
          created_at: string
          description: string | null
          id: string
          topic_name: string
        }
        Insert: {
          bible_verses?: Json
          created_at?: string
          description?: string | null
          id?: string
          topic_name: string
        }
        Update: {
          bible_verses?: Json
          created_at?: string
          description?: string | null
          id?: string
          topic_name?: string
        }
        Relationships: []
      }
      devotionals: {
        Row: {
          bible_verse: string
          created_at: string | null
          date: string
          id: string
          message: string
          state: string
          title: string
          topic: string
          type: string
        }
        Insert: {
          bible_verse: string
          created_at?: string | null
          date?: string
          id?: string
          message: string
          state: string
          title: string
          topic: string
          type: string
        }
        Update: {
          bible_verse?: string
          created_at?: string | null
          date?: string
          id?: string
          message?: string
          state?: string
          title?: string
          topic?: string
          type?: string
        }
        Relationships: []
      }
      direct_messages: {
        Row: {
          content: string
          created_at: string
          id: string
          is_read: boolean | null
          read_at: string | null
          recipient_id: string
          sender_id: string
        }
        Insert: {
          content: string
          created_at?: string
          id?: string
          is_read?: boolean | null
          read_at?: string | null
          recipient_id: string
          sender_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          is_read?: boolean | null
          read_at?: string | null
          recipient_id?: string
          sender_id?: string
        }
        Relationships: []
      }
      documents: {
        Row: {
          content: Json | null
          created_at: string | null
          folder_id: string | null
          id: string
          last_edited_by: string | null
          owner_id: string
          title: string
          updated_at: string | null
        }
        Insert: {
          content?: Json | null
          created_at?: string | null
          folder_id?: string | null
          id?: string
          last_edited_by?: string | null
          owner_id: string
          title?: string
          updated_at?: string | null
        }
        Update: {
          content?: Json | null
          created_at?: string | null
          folder_id?: string | null
          id?: string
          last_edited_by?: string | null
          owner_id?: string
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "documents_folder_id_fkey"
            columns: ["folder_id"]
            isOneToOne: false
            referencedRelation: "folders"
            referencedColumns: ["id"]
          },
        ]
      }
      donation_campaigns: {
        Row: {
          created_at: string
          current_amount: number
          goal_amount: number
          id: string
          image_url: string | null
          status: string
          story: string
          title: string
          type: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          current_amount?: number
          goal_amount: number
          id?: string
          image_url?: string | null
          status?: string
          story: string
          title: string
          type: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          current_amount?: number
          goal_amount?: number
          id?: string
          image_url?: string | null
          status?: string
          story?: string
          title?: string
          type?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      donations: {
        Row: {
          amount: number
          campaign_id: string
          created_at: string
          donor_id: string
          id: string
          is_anonymous: boolean
          message: string | null
        }
        Insert: {
          amount: number
          campaign_id: string
          created_at?: string
          donor_id: string
          id?: string
          is_anonymous?: boolean
          message?: string | null
        }
        Update: {
          amount?: number
          campaign_id?: string
          created_at?: string
          donor_id?: string
          id?: string
          is_anonymous?: boolean
          message?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "donations_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "donation_campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      drive_files: {
        Row: {
          created_at: string | null
          file_path: string
          file_size: number
          file_type: string
          folder_id: string | null
          id: string
          name: string
          owner_id: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          file_path: string
          file_size: number
          file_type: string
          folder_id?: string | null
          id?: string
          name: string
          owner_id: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          file_path?: string
          file_size?: number
          file_type?: string
          folder_id?: string | null
          id?: string
          name?: string
          owner_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "drive_files_folder_id_fkey"
            columns: ["folder_id"]
            isOneToOne: false
            referencedRelation: "folders"
            referencedColumns: ["id"]
          },
        ]
      }
      email_accounts: {
        Row: {
          created_at: string | null
          email_address: string
          id: string
          storage_used_mb: number | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          email_address: string
          id?: string
          storage_used_mb?: number | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          email_address?: string
          id?: string
          storage_used_mb?: number | null
          user_id?: string
        }
        Relationships: []
      }
      emails: {
        Row: {
          account_id: string
          attachments: Json | null
          bcc_addresses: string[] | null
          body: string | null
          cc_addresses: string[] | null
          created_at: string | null
          folder: string | null
          from_address: string
          id: string
          is_read: boolean | null
          is_starred: boolean | null
          subject: string | null
          to_addresses: string[]
        }
        Insert: {
          account_id: string
          attachments?: Json | null
          bcc_addresses?: string[] | null
          body?: string | null
          cc_addresses?: string[] | null
          created_at?: string | null
          folder?: string | null
          from_address: string
          id?: string
          is_read?: boolean | null
          is_starred?: boolean | null
          subject?: string | null
          to_addresses: string[]
        }
        Update: {
          account_id?: string
          attachments?: Json | null
          bcc_addresses?: string[] | null
          body?: string | null
          cc_addresses?: string[] | null
          created_at?: string | null
          folder?: string | null
          from_address?: string
          id?: string
          is_read?: boolean | null
          is_starred?: boolean | null
          subject?: string | null
          to_addresses?: string[]
        }
        Relationships: [
          {
            foreignKeyName: "emails_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "email_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      emotional_events: {
        Row: {
          analysis_summary: string | null
          confidence_score: number | null
          content_id: string | null
          content_preview: string | null
          content_type: string
          created_at: string | null
          detected_emotion: Database["public"]["Enums"]["emotion_type"]
          id: string
          intervention_response: string | null
          intervention_sent: boolean | null
          requires_intervention: boolean | null
          severity: Database["public"]["Enums"]["emotion_severity"]
          user_id: string
        }
        Insert: {
          analysis_summary?: string | null
          confidence_score?: number | null
          content_id?: string | null
          content_preview?: string | null
          content_type: string
          created_at?: string | null
          detected_emotion: Database["public"]["Enums"]["emotion_type"]
          id?: string
          intervention_response?: string | null
          intervention_sent?: boolean | null
          requires_intervention?: boolean | null
          severity?: Database["public"]["Enums"]["emotion_severity"]
          user_id: string
        }
        Update: {
          analysis_summary?: string | null
          confidence_score?: number | null
          content_id?: string | null
          content_preview?: string | null
          content_type?: string
          created_at?: string | null
          detected_emotion?: Database["public"]["Enums"]["emotion_type"]
          id?: string
          intervention_response?: string | null
          intervention_sent?: boolean | null
          requires_intervention?: boolean | null
          severity?: Database["public"]["Enums"]["emotion_severity"]
          user_id?: string
        }
        Relationships: []
      }
      endorsements: {
        Row: {
          comment: string | null
          created_at: string | null
          endorsed_id: string
          endorser_id: string
          id: string
          skill: string
        }
        Insert: {
          comment?: string | null
          created_at?: string | null
          endorsed_id: string
          endorser_id: string
          id?: string
          skill: string
        }
        Update: {
          comment?: string | null
          created_at?: string | null
          endorsed_id?: string
          endorser_id?: string
          id?: string
          skill?: string
        }
        Relationships: []
      }
      event_reviews: {
        Row: {
          comment: string | null
          created_at: string
          event_id: string
          event_rating: number | null
          id: string
          organizer_rating: number | null
          reviewer_id: string
        }
        Insert: {
          comment?: string | null
          created_at?: string
          event_id: string
          event_rating?: number | null
          id?: string
          organizer_rating?: number | null
          reviewer_id: string
        }
        Update: {
          comment?: string | null
          created_at?: string
          event_id?: string
          event_rating?: number | null
          id?: string
          organizer_rating?: number | null
          reviewer_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_reviews_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      event_rsvps: {
        Row: {
          created_at: string
          event_id: string
          id: string
          status: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          event_id: string
          id?: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          event_id?: string
          id?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_rsvps_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      events: {
        Row: {
          category_id: string
          created_at: string
          creator_id: string
          description: string
          duration_minutes: number
          event_date: string
          id: string
          image_url: string | null
          is_public: boolean
          location_address: string | null
          location_lat: number | null
          location_lng: number | null
          location_name: string
          max_participants: number | null
          require_id_verification: boolean
          status: string
          title: string
          updated_at: string
        }
        Insert: {
          category_id: string
          created_at?: string
          creator_id: string
          description: string
          duration_minutes?: number
          event_date: string
          id?: string
          image_url?: string | null
          is_public?: boolean
          location_address?: string | null
          location_lat?: number | null
          location_lng?: number | null
          location_name: string
          max_participants?: number | null
          require_id_verification?: boolean
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          category_id?: string
          created_at?: string
          creator_id?: string
          description?: string
          duration_minutes?: number
          event_date?: string
          id?: string
          image_url?: string | null
          is_public?: boolean
          location_address?: string | null
          location_lat?: number | null
          location_lng?: number | null
          location_name?: string
          max_participants?: number | null
          require_id_verification?: boolean
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "events_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "activity_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      experience_logs: {
        Row: {
          action_type: string
          created_at: string
          description: string | null
          id: string
          points_earned: number
          user_id: string
        }
        Insert: {
          action_type: string
          created_at?: string
          description?: string | null
          id?: string
          points_earned: number
          user_id: string
        }
        Update: {
          action_type?: string
          created_at?: string
          description?: string | null
          id?: string
          points_earned?: number
          user_id?: string
        }
        Relationships: []
      }
      faq_items: {
        Row: {
          answer: string
          created_at: string
          id: string
          is_active: boolean
          priority: number | null
          question: string
          slug: string
          sort_order: number
          updated_at: string
        }
        Insert: {
          answer: string
          created_at?: string
          id?: string
          is_active?: boolean
          priority?: number | null
          question: string
          slug: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          answer?: string
          created_at?: string
          id?: string
          is_active?: boolean
          priority?: number | null
          question?: string
          slug?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      field_tooltips: {
        Row: {
          created_at: string
          faq_link: string | null
          field_key: string
          id: string
          is_active: boolean
          page_key: string
          tooltip_text: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          faq_link?: string | null
          field_key: string
          id?: string
          is_active?: boolean
          page_key: string
          tooltip_text: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          faq_link?: string | null
          field_key?: string
          id?: string
          is_active?: boolean
          page_key?: string
          tooltip_text?: string
          updated_at?: string
        }
        Relationships: []
      }
      folders: {
        Row: {
          created_at: string | null
          id: string
          name: string
          parent_folder_id: string | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          name: string
          parent_folder_id?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          name?: string
          parent_folder_id?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "folders_parent_folder_id_fkey"
            columns: ["parent_folder_id"]
            isOneToOne: false
            referencedRelation: "folders"
            referencedColumns: ["id"]
          },
        ]
      }
      forum_members: {
        Row: {
          forum_id: string
          id: string
          joined_at: string
          role: string | null
          user_id: string
        }
        Insert: {
          forum_id: string
          id?: string
          joined_at?: string
          role?: string | null
          user_id: string
        }
        Update: {
          forum_id?: string
          id?: string
          joined_at?: string
          role?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "forum_members_forum_id_fkey"
            columns: ["forum_id"]
            isOneToOne: false
            referencedRelation: "forums"
            referencedColumns: ["id"]
          },
        ]
      }
      forum_post_reactions: {
        Row: {
          created_at: string
          id: string
          post_id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          post_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          post_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "forum_post_reactions_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "forum_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      forum_posts: {
        Row: {
          content: string
          created_at: string
          forum_id: string
          id: string
          is_anonymous: boolean | null
          is_pinned: boolean | null
          like_count: number | null
          parent_id: string | null
          reply_count: number | null
          title: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          content: string
          created_at?: string
          forum_id: string
          id?: string
          is_anonymous?: boolean | null
          is_pinned?: boolean | null
          like_count?: number | null
          parent_id?: string | null
          reply_count?: number | null
          title?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          forum_id?: string
          id?: string
          is_anonymous?: boolean | null
          is_pinned?: boolean | null
          like_count?: number | null
          parent_id?: string | null
          reply_count?: number | null
          title?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "forum_posts_forum_id_fkey"
            columns: ["forum_id"]
            isOneToOne: false
            referencedRelation: "forums"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "forum_posts_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "forum_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      forums: {
        Row: {
          category: string
          color: string | null
          created_at: string
          created_by: string | null
          description: string | null
          icon: string | null
          id: string
          is_private: boolean | null
          member_count: number | null
          name: string
          post_count: number | null
          updated_at: string
        }
        Insert: {
          category: string
          color?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          icon?: string | null
          id?: string
          is_private?: boolean | null
          member_count?: number | null
          name: string
          post_count?: number | null
          updated_at?: string
        }
        Update: {
          category?: string
          color?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          icon?: string | null
          id?: string
          is_private?: boolean | null
          member_count?: number | null
          name?: string
          post_count?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      freelance_gigs: {
        Row: {
          budget: number
          category_id: string | null
          client_id: string
          created_at: string | null
          deadline: string | null
          description: string
          freelancer_id: string | null
          id: string
          is_remote: boolean | null
          location: string | null
          status: string | null
          timeline: string | null
          title: string
          updated_at: string | null
        }
        Insert: {
          budget: number
          category_id?: string | null
          client_id: string
          created_at?: string | null
          deadline?: string | null
          description: string
          freelancer_id?: string | null
          id?: string
          is_remote?: boolean | null
          location?: string | null
          status?: string | null
          timeline?: string | null
          title: string
          updated_at?: string | null
        }
        Update: {
          budget?: number
          category_id?: string | null
          client_id?: string
          created_at?: string | null
          deadline?: string | null
          description?: string
          freelancer_id?: string | null
          id?: string
          is_remote?: boolean | null
          location?: string | null
          status?: string | null
          timeline?: string | null
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "freelance_gigs_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "service_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      global_rules: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          priority: number
          rule_content: string
          rule_name: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          priority?: number
          rule_content: string
          rule_name: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          priority?: number
          rule_content?: string
          rule_name?: string
          updated_at?: string
        }
        Relationships: []
      }
      goals: {
        Row: {
          action_steps: Json | null
          category: string
          created_at: string
          id: string
          progress: number
          target_date: string | null
          title: string
          updated_at: string
          user_id: string
          why_it_matters: string | null
        }
        Insert: {
          action_steps?: Json | null
          category?: string
          created_at?: string
          id?: string
          progress?: number
          target_date?: string | null
          title: string
          updated_at?: string
          user_id: string
          why_it_matters?: string | null
        }
        Update: {
          action_steps?: Json | null
          category?: string
          created_at?: string
          id?: string
          progress?: number
          target_date?: string | null
          title?: string
          updated_at?: string
          user_id?: string
          why_it_matters?: string | null
        }
        Relationships: []
      }
      group_members: {
        Row: {
          group_id: string
          id: string
          joined_at: string | null
          role: string | null
          user_id: string
        }
        Insert: {
          group_id: string
          id?: string
          joined_at?: string | null
          role?: string | null
          user_id: string
        }
        Update: {
          group_id?: string
          id?: string
          joined_at?: string | null
          role?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "group_members_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "chat_groups"
            referencedColumns: ["id"]
          },
        ]
      }
      group_post_comments: {
        Row: {
          content: string
          created_at: string
          id: string
          parent_comment_id: string | null
          post_id: string
          updated_at: string
          user_id: string
        }
        Insert: {
          content: string
          created_at?: string
          id?: string
          parent_comment_id?: string | null
          post_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          parent_comment_id?: string | null
          post_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "group_post_comments_parent_comment_id_fkey"
            columns: ["parent_comment_id"]
            isOneToOne: false
            referencedRelation: "group_post_comments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "group_post_comments_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "group_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      group_post_reactions: {
        Row: {
          created_at: string
          id: string
          post_id: string
          reaction_type: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          post_id: string
          reaction_type?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          post_id?: string
          reaction_type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "group_post_reactions_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "group_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      group_posts: {
        Row: {
          comment_count: number | null
          content: string
          created_at: string
          group_id: string
          id: string
          is_pinned: boolean | null
          like_count: number | null
          media_urls: Json | null
          title: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          comment_count?: number | null
          content: string
          created_at?: string
          group_id: string
          id?: string
          is_pinned?: boolean | null
          like_count?: number | null
          media_urls?: Json | null
          title?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          comment_count?: number | null
          content?: string
          created_at?: string
          group_id?: string
          id?: string
          is_pinned?: boolean | null
          like_count?: number | null
          media_urls?: Json | null
          title?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "group_posts_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "groups"
            referencedColumns: ["id"]
          },
        ]
      }
      groups: {
        Row: {
          avatar_url: string | null
          banner_url: string | null
          created_at: string
          creator_id: string
          description: string | null
          id: string
          member_count: number | null
          name: string
          post_count: number | null
          updated_at: string
          visibility: string
        }
        Insert: {
          avatar_url?: string | null
          banner_url?: string | null
          created_at?: string
          creator_id: string
          description?: string | null
          id?: string
          member_count?: number | null
          name: string
          post_count?: number | null
          updated_at?: string
          visibility?: string
        }
        Update: {
          avatar_url?: string | null
          banner_url?: string | null
          created_at?: string
          creator_id?: string
          description?: string | null
          id?: string
          member_count?: number | null
          name?: string
          post_count?: number | null
          updated_at?: string
          visibility?: string
        }
        Relationships: []
      }
      id_verifications: {
        Row: {
          created_at: string | null
          id: string
          id_file_1_path: string
          id_file_2_path: string | null
          id_type_1: string
          id_type_2: string | null
          updated_at: string | null
          user_id: string
          verification_status: string | null
          verified_at: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          id_file_1_path: string
          id_file_2_path?: string | null
          id_type_1: string
          id_type_2?: string | null
          updated_at?: string | null
          user_id: string
          verification_status?: string | null
          verified_at?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          id_file_1_path?: string
          id_file_2_path?: string | null
          id_type_1?: string
          id_type_2?: string | null
          updated_at?: string | null
          user_id?: string
          verification_status?: string | null
          verified_at?: string | null
        }
        Relationships: []
      }
      instructor_matches: {
        Row: {
          created_at: string | null
          id: string
          instructor_id: string
          match_score: number | null
          status: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          instructor_id: string
          match_score?: number | null
          status?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          instructor_id?: string
          match_score?: number | null
          status?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "instructor_matches_instructor_id_fkey"
            columns: ["instructor_id"]
            isOneToOne: false
            referencedRelation: "instructors"
            referencedColumns: ["id"]
          },
        ]
      }
      instructors: {
        Row: {
          availability: Json | null
          bio: string | null
          certifications: string[] | null
          created_at: string | null
          experience_years: number | null
          hourly_rate: number | null
          id: string
          name: string
          rating: number | null
          specializations: string[]
          total_reviews: number | null
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          availability?: Json | null
          bio?: string | null
          certifications?: string[] | null
          created_at?: string | null
          experience_years?: number | null
          hourly_rate?: number | null
          id?: string
          name: string
          rating?: number | null
          specializations: string[]
          total_reviews?: number | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          availability?: Json | null
          bio?: string | null
          certifications?: string[] | null
          created_at?: string | null
          experience_years?: number | null
          hourly_rate?: number | null
          id?: string
          name?: string
          rating?: number | null
          specializations?: string[]
          total_reviews?: number | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      interests: {
        Row: {
          category: string
          created_at: string | null
          id: string
          name: string
        }
        Insert: {
          category: string
          created_at?: string | null
          id?: string
          name: string
        }
        Update: {
          category?: string
          created_at?: string | null
          id?: string
          name?: string
        }
        Relationships: []
      }
      job_applications: {
        Row: {
          applicant_id: string
          cover_letter: string | null
          created_at: string | null
          id: string
          job_id: string
          resume_url: string | null
          status: string | null
          updated_at: string | null
        }
        Insert: {
          applicant_id: string
          cover_letter?: string | null
          created_at?: string | null
          id?: string
          job_id: string
          resume_url?: string | null
          status?: string | null
          updated_at?: string | null
        }
        Update: {
          applicant_id?: string
          cover_letter?: string | null
          created_at?: string | null
          id?: string
          job_id?: string
          resume_url?: string | null
          status?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "job_applications_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "job_listings"
            referencedColumns: ["id"]
          },
        ]
      }
      job_listings: {
        Row: {
          category_id: string | null
          company_name: string
          created_at: string | null
          deadline: string | null
          description: string
          employer_id: string
          id: string
          job_type: string | null
          location: string | null
          position: string
          requirements: string | null
          salary_range: string | null
          status: string | null
          updated_at: string | null
        }
        Insert: {
          category_id?: string | null
          company_name: string
          created_at?: string | null
          deadline?: string | null
          description: string
          employer_id: string
          id?: string
          job_type?: string | null
          location?: string | null
          position: string
          requirements?: string | null
          salary_range?: string | null
          status?: string | null
          updated_at?: string | null
        }
        Update: {
          category_id?: string | null
          company_name?: string
          created_at?: string | null
          deadline?: string | null
          description?: string
          employer_id?: string
          id?: string
          job_type?: string | null
          location?: string | null
          position?: string
          requirements?: string | null
          salary_range?: string | null
          status?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "job_listings_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "service_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      journals: {
        Row: {
          content: string
          created_at: string | null
          emotion: string | null
          id: string
          prompt: string | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          content: string
          created_at?: string | null
          emotion?: string | null
          id?: string
          prompt?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string | null
          emotion?: string | null
          id?: string
          prompt?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      knowledge_base_chunks: {
        Row: {
          category: string | null
          content: string
          created_at: string
          id: string
          is_enabled: boolean | null
          keywords: string[] | null
          priority: number | null
          section_order: number | null
          title: string
          updated_at: string
          word_count: number | null
        }
        Insert: {
          category?: string | null
          content: string
          created_at?: string
          id?: string
          is_enabled?: boolean | null
          keywords?: string[] | null
          priority?: number | null
          section_order?: number | null
          title: string
          updated_at?: string
          word_count?: number | null
        }
        Update: {
          category?: string | null
          content?: string
          created_at?: string
          id?: string
          is_enabled?: boolean | null
          keywords?: string[] | null
          priority?: number | null
          section_order?: number | null
          title?: string
          updated_at?: string
          word_count?: number | null
        }
        Relationships: []
      }
      listen_in_settings: {
        Row: {
          analyze_comments: boolean | null
          analyze_messages: boolean | null
          analyze_posts: boolean | null
          created_at: string | null
          enabled: boolean | null
          id: string
          intervention_frequency_hours: number | null
          last_intervention_at: string | null
          notify_on_positive: boolean | null
          receive_check_ins: boolean | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          analyze_comments?: boolean | null
          analyze_messages?: boolean | null
          analyze_posts?: boolean | null
          created_at?: string | null
          enabled?: boolean | null
          id?: string
          intervention_frequency_hours?: number | null
          last_intervention_at?: string | null
          notify_on_positive?: boolean | null
          receive_check_ins?: boolean | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          analyze_comments?: boolean | null
          analyze_messages?: boolean | null
          analyze_posts?: boolean | null
          created_at?: string | null
          enabled?: boolean | null
          id?: string
          intervention_frequency_hours?: number | null
          last_intervention_at?: string | null
          notify_on_positive?: boolean | null
          receive_check_ins?: boolean | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      live_streams: {
        Row: {
          created_at: string
          description: string | null
          ended_at: string | null
          id: string
          playback_url: string | null
          rtmp_url: string | null
          started_at: string | null
          status: string | null
          stream_key: string
          thumbnail_url: string | null
          title: string
          user_id: string
          viewer_count: number | null
        }
        Insert: {
          created_at?: string
          description?: string | null
          ended_at?: string | null
          id?: string
          playback_url?: string | null
          rtmp_url?: string | null
          started_at?: string | null
          status?: string | null
          stream_key: string
          thumbnail_url?: string | null
          title: string
          user_id: string
          viewer_count?: number | null
        }
        Update: {
          created_at?: string
          description?: string | null
          ended_at?: string | null
          id?: string
          playback_url?: string | null
          rtmp_url?: string | null
          started_at?: string | null
          status?: string | null
          stream_key?: string
          thumbnail_url?: string | null
          title?: string
          user_id?: string
          viewer_count?: number | null
        }
        Relationships: []
      }
      marketplace_categories: {
        Row: {
          created_at: string
          description: string | null
          icon: string | null
          id: string
          name: string
          slug: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          icon?: string | null
          id?: string
          name: string
          slug: string
        }
        Update: {
          created_at?: string
          description?: string | null
          icon?: string | null
          id?: string
          name?: string
          slug?: string
        }
        Relationships: []
      }
      marketplace_listings: {
        Row: {
          category_id: string | null
          created_at: string
          currency: string | null
          description: string
          id: string
          images: Json | null
          location: string | null
          price: number
          quantity: number | null
          seller_id: string
          status: string | null
          tags: string[] | null
          title: string
          type: string | null
          updated_at: string
          view_count: number | null
        }
        Insert: {
          category_id?: string | null
          created_at?: string
          currency?: string | null
          description: string
          id?: string
          images?: Json | null
          location?: string | null
          price: number
          quantity?: number | null
          seller_id: string
          status?: string | null
          tags?: string[] | null
          title: string
          type?: string | null
          updated_at?: string
          view_count?: number | null
        }
        Update: {
          category_id?: string | null
          created_at?: string
          currency?: string | null
          description?: string
          id?: string
          images?: Json | null
          location?: string | null
          price?: number
          quantity?: number | null
          seller_id?: string
          status?: string | null
          tags?: string[] | null
          title?: string
          type?: string | null
          updated_at?: string
          view_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "marketplace_listings_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "marketplace_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      marketplace_reviews: {
        Row: {
          created_at: string
          id: string
          listing_id: string
          rating: number
          review: string | null
          reviewer_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          listing_id: string
          rating: number
          review?: string | null
          reviewer_id: string
        }
        Update: {
          created_at?: string
          id?: string
          listing_id?: string
          rating?: number
          review?: string | null
          reviewer_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "marketplace_reviews_listing_id_fkey"
            columns: ["listing_id"]
            isOneToOne: false
            referencedRelation: "marketplace_listings"
            referencedColumns: ["id"]
          },
        ]
      }
      matching_preferences: {
        Row: {
          budget_range: Json | null
          communication_style: string | null
          created_at: string | null
          goals: string | null
          id: string
          preferred_specializations: string[] | null
          preferred_time_slots: Json | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          budget_range?: Json | null
          communication_style?: string | null
          created_at?: string | null
          goals?: string | null
          id?: string
          preferred_specializations?: string[] | null
          preferred_time_slots?: Json | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          budget_range?: Json | null
          communication_style?: string | null
          created_at?: string | null
          goals?: string | null
          id?: string
          preferred_specializations?: string[] | null
          preferred_time_slots?: Json | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      media_library: {
        Row: {
          alt_text: string | null
          caption: string | null
          created_at: string
          file_name: string
          file_path: string
          file_size: number
          file_type: string
          height: number | null
          id: string
          mime_type: string
          user_id: string
          width: number | null
        }
        Insert: {
          alt_text?: string | null
          caption?: string | null
          created_at?: string
          file_name: string
          file_path: string
          file_size: number
          file_type: string
          height?: number | null
          id?: string
          mime_type: string
          user_id: string
          width?: number | null
        }
        Update: {
          alt_text?: string | null
          caption?: string | null
          created_at?: string
          file_name?: string
          file_path?: string
          file_size?: number
          file_type?: string
          height?: number | null
          id?: string
          mime_type?: string
          user_id?: string
          width?: number | null
        }
        Relationships: []
      }
      memory_layers: {
        Row: {
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          layer_name: string
          layer_type: string
          metadata: Json | null
          priority: number
          rules: Json
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          layer_name: string
          layer_type?: string
          metadata?: Json | null
          priority?: number
          rules?: Json
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          layer_name?: string
          layer_type?: string
          metadata?: Json | null
          priority?: number
          rules?: Json
          updated_at?: string
        }
        Relationships: []
      }
      message_threads: {
        Row: {
          created_at: string
          id: string
          last_message_at: string
          participant1_id: string
          participant2_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          last_message_at?: string
          participant1_id: string
          participant2_id: string
        }
        Update: {
          created_at?: string
          id?: string
          last_message_at?: string
          participant1_id?: string
          participant2_id?: string
        }
        Relationships: []
      }
      messages: {
        Row: {
          attachments: Json | null
          content: string
          created_at: string | null
          group_id: string | null
          id: string
          read_at: string | null
          recipient_id: string | null
          sender_id: string
          updated_at: string | null
        }
        Insert: {
          attachments?: Json | null
          content: string
          created_at?: string | null
          group_id?: string | null
          id?: string
          read_at?: string | null
          recipient_id?: string | null
          sender_id: string
          updated_at?: string | null
        }
        Update: {
          attachments?: Json | null
          content?: string
          created_at?: string | null
          group_id?: string | null
          id?: string
          read_at?: string | null
          recipient_id?: string | null
          sender_id?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      news_categories: {
        Row: {
          color: string
          created_at: string
          description: string | null
          icon: string
          id: string
          name: string
          slug: string
        }
        Insert: {
          color: string
          created_at?: string
          description?: string | null
          icon: string
          id?: string
          name: string
          slug: string
        }
        Update: {
          color?: string
          created_at?: string
          description?: string | null
          icon?: string
          id?: string
          name?: string
          slug?: string
        }
        Relationships: []
      }
      news_celebrations: {
        Row: {
          celebration_type: string
          created_at: string
          id: string
          submission_id: string
          user_id: string
        }
        Insert: {
          celebration_type?: string
          created_at?: string
          id?: string
          submission_id: string
          user_id: string
        }
        Update: {
          celebration_type?: string
          created_at?: string
          id?: string
          submission_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "news_celebrations_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "news_submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      news_comments: {
        Row: {
          content: string
          created_at: string
          id: string
          is_approved: boolean | null
          submission_id: string
          updated_at: string
          user_id: string
        }
        Insert: {
          content: string
          created_at?: string
          id?: string
          is_approved?: boolean | null
          submission_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          is_approved?: boolean | null
          submission_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "news_comments_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "news_submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      news_submissions: {
        Row: {
          category_id: string
          content: string
          created_at: string
          id: string
          is_featured: boolean | null
          is_spotlight: boolean | null
          is_verified_testimony: boolean | null
          media_urls: Json | null
          moderated_at: string | null
          moderated_by: string | null
          moderation_notes: string | null
          published_at: string | null
          status: string
          summary: string | null
          title: string
          updated_at: string
          user_id: string
          views_count: number | null
          visibility: string
        }
        Insert: {
          category_id: string
          content: string
          created_at?: string
          id?: string
          is_featured?: boolean | null
          is_spotlight?: boolean | null
          is_verified_testimony?: boolean | null
          media_urls?: Json | null
          moderated_at?: string | null
          moderated_by?: string | null
          moderation_notes?: string | null
          published_at?: string | null
          status?: string
          summary?: string | null
          title: string
          updated_at?: string
          user_id: string
          views_count?: number | null
          visibility?: string
        }
        Update: {
          category_id?: string
          content?: string
          created_at?: string
          id?: string
          is_featured?: boolean | null
          is_spotlight?: boolean | null
          is_verified_testimony?: boolean | null
          media_urls?: Json | null
          moderated_at?: string | null
          moderated_by?: string | null
          moderation_notes?: string | null
          published_at?: string | null
          status?: string
          summary?: string | null
          title?: string
          updated_at?: string
          user_id?: string
          views_count?: number | null
          visibility?: string
        }
        Relationships: [
          {
            foreignKeyName: "news_submissions_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "news_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      office_members: {
        Row: {
          id: string
          is_admin: boolean | null
          joined_at: string
          office_id: string
          professional_id: string
          role: string
        }
        Insert: {
          id?: string
          is_admin?: boolean | null
          joined_at?: string
          office_id: string
          professional_id: string
          role: string
        }
        Update: {
          id?: string
          is_admin?: boolean | null
          joined_at?: string
          office_id?: string
          professional_id?: string
          role?: string
        }
        Relationships: [
          {
            foreignKeyName: "office_members_office_id_fkey"
            columns: ["office_id"]
            isOneToOne: false
            referencedRelation: "offices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "office_members_professional_id_fkey"
            columns: ["professional_id"]
            isOneToOne: false
            referencedRelation: "professionals"
            referencedColumns: ["id"]
          },
        ]
      }
      offices: {
        Row: {
          created_at: string
          description: string | null
          enterprise_tier: boolean | null
          id: string
          location: string | null
          logo_url: string | null
          name: string
          specialty: string | null
          updated_at: string
          user_id: string
          website_url: string | null
        }
        Insert: {
          created_at?: string
          description?: string | null
          enterprise_tier?: boolean | null
          id?: string
          location?: string | null
          logo_url?: string | null
          name: string
          specialty?: string | null
          updated_at?: string
          user_id: string
          website_url?: string | null
        }
        Update: {
          created_at?: string
          description?: string | null
          enterprise_tier?: boolean | null
          id?: string
          location?: string | null
          logo_url?: string | null
          name?: string
          specialty?: string | null
          updated_at?: string
          user_id?: string
          website_url?: string | null
        }
        Relationships: []
      }
      partnership_messages: {
        Row: {
          created_at: string
          id: string
          message: string
          partnership_id: string | null
          sender_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          message: string
          partnership_id?: string | null
          sender_id: string
        }
        Update: {
          created_at?: string
          id?: string
          message?: string
          partnership_id?: string | null
          sender_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "partnership_messages_partnership_id_fkey"
            columns: ["partnership_id"]
            isOneToOne: false
            referencedRelation: "accountability_partnerships"
            referencedColumns: ["id"]
          },
        ]
      }
      pet_profiles: {
        Row: {
          age_years: number | null
          breed: string | null
          created_at: string
          id: string
          is_featured: boolean | null
          name: string
          owner_id: string
          personality: string | null
          photo_url: string | null
          species: string
          story: string | null
          updated_at: string
        }
        Insert: {
          age_years?: number | null
          breed?: string | null
          created_at?: string
          id?: string
          is_featured?: boolean | null
          name: string
          owner_id: string
          personality?: string | null
          photo_url?: string | null
          species: string
          story?: string | null
          updated_at?: string
        }
        Update: {
          age_years?: number | null
          breed?: string | null
          created_at?: string
          id?: string
          is_featured?: boolean | null
          name?: string
          owner_id?: string
          personality?: string | null
          photo_url?: string | null
          species?: string
          story?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      platform_connections: {
        Row: {
          created_at: string | null
          id: string
          is_connected: boolean | null
          last_synced: string | null
          platform_data: Json | null
          platform_name: string
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          is_connected?: boolean | null
          last_synced?: string | null
          platform_data?: Json | null
          platform_name: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          is_connected?: boolean | null
          last_synced?: string | null
          platform_data?: Json | null
          platform_name?: string
          user_id?: string
        }
        Relationships: []
      }
      platform_rules: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          platform_name: string
          priority: number
          rule_content: string
          rule_name: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          platform_name: string
          priority?: number
          rule_content: string
          rule_name: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          platform_name?: string
          priority?: number
          rule_content?: string
          rule_name?: string
          updated_at?: string
        }
        Relationships: []
      }
      playlist_items: {
        Row: {
          created_at: string | null
          id: string
          playlist_id: string
          position: number
          video_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          playlist_id: string
          position: number
          video_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          playlist_id?: string
          position?: number
          video_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "playlist_items_playlist_id_fkey"
            columns: ["playlist_id"]
            isOneToOne: false
            referencedRelation: "video_playlists"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "playlist_items_video_id_fkey"
            columns: ["video_id"]
            isOneToOne: false
            referencedRelation: "videos"
            referencedColumns: ["id"]
          },
        ]
      }
      pledges: {
        Row: {
          amount: number
          created_at: string | null
          frequency: string
          id: string
          next_payment_date: string | null
          payment_method: Json | null
          status: string | null
          user_id: string
        }
        Insert: {
          amount: number
          created_at?: string | null
          frequency: string
          id?: string
          next_payment_date?: string | null
          payment_method?: Json | null
          status?: string | null
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string | null
          frequency?: string
          id?: string
          next_payment_date?: string | null
          payment_method?: Json | null
          status?: string | null
          user_id?: string
        }
        Relationships: []
      }
      poll_options: {
        Row: {
          created_at: string
          id: string
          option_text: string
          poll_id: string
          vote_count: number | null
        }
        Insert: {
          created_at?: string
          id?: string
          option_text: string
          poll_id: string
          vote_count?: number | null
        }
        Update: {
          created_at?: string
          id?: string
          option_text?: string
          poll_id?: string
          vote_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "poll_options_poll_id_fkey"
            columns: ["poll_id"]
            isOneToOne: false
            referencedRelation: "polls"
            referencedColumns: ["id"]
          },
        ]
      }
      poll_votes: {
        Row: {
          created_at: string
          id: string
          option_id: string
          poll_id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          option_id: string
          poll_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          option_id?: string
          poll_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "poll_votes_option_id_fkey"
            columns: ["option_id"]
            isOneToOne: false
            referencedRelation: "poll_options"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "poll_votes_poll_id_fkey"
            columns: ["poll_id"]
            isOneToOne: false
            referencedRelation: "polls"
            referencedColumns: ["id"]
          },
        ]
      }
      polls: {
        Row: {
          created_at: string
          description: string | null
          expires_at: string | null
          id: string
          is_anonymous: boolean | null
          is_multiple_choice: boolean | null
          title: string
          total_votes: number | null
          user_id: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          expires_at?: string | null
          id?: string
          is_anonymous?: boolean | null
          is_multiple_choice?: boolean | null
          title: string
          total_votes?: number | null
          user_id: string
        }
        Update: {
          created_at?: string
          description?: string | null
          expires_at?: string | null
          id?: string
          is_anonymous?: boolean | null
          is_multiple_choice?: boolean | null
          title?: string
          total_votes?: number | null
          user_id?: string
        }
        Relationships: []
      }
      post_comments: {
        Row: {
          content: string
          created_at: string
          id: string
          like_count: number | null
          parent_comment_id: string | null
          post_id: string
          updated_at: string
          user_id: string
        }
        Insert: {
          content: string
          created_at?: string
          id?: string
          like_count?: number | null
          parent_comment_id?: string | null
          post_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          like_count?: number | null
          parent_comment_id?: string | null
          post_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "post_comments_parent_comment_id_fkey"
            columns: ["parent_comment_id"]
            isOneToOne: false
            referencedRelation: "post_comments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "post_comments_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "social_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      post_reactions: {
        Row: {
          created_at: string
          id: string
          post_id: string
          reaction_type: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          post_id: string
          reaction_type?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          post_id?: string
          reaction_type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "post_reactions_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "social_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      post_shares: {
        Row: {
          created_at: string
          id: string
          post_id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          post_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          post_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "post_shares_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "social_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      practice_tasks: {
        Row: {
          created_at: string
          id: string
          task_description: string
          task_type: string
          topic_id: string | null
        }
        Insert: {
          created_at?: string
          id?: string
          task_description: string
          task_type?: string
          topic_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          task_description?: string
          task_type?: string
          topic_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "practice_tasks_topic_id_fkey"
            columns: ["topic_id"]
            isOneToOne: false
            referencedRelation: "devotional_topics"
            referencedColumns: ["id"]
          },
        ]
      }
      presentations: {
        Row: {
          created_at: string | null
          folder_id: string | null
          id: string
          last_edited_by: string | null
          owner_id: string
          slides: Json | null
          title: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          folder_id?: string | null
          id?: string
          last_edited_by?: string | null
          owner_id: string
          slides?: Json | null
          title?: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          folder_id?: string | null
          id?: string
          last_edited_by?: string | null
          owner_id?: string
          slides?: Json | null
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "presentations_folder_id_fkey"
            columns: ["folder_id"]
            isOneToOne: false
            referencedRelation: "folders"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          category_id: string | null
          created_at: string
          description: string | null
          gallery_images: string[] | null
          id: string
          image_url: string | null
          is_featured: boolean | null
          name: string
          price: number
          sale_price: number | null
          sku: string | null
          slug: string
          stock_quantity: number
          updated_at: string
        }
        Insert: {
          category_id?: string | null
          created_at?: string
          description?: string | null
          gallery_images?: string[] | null
          id?: string
          image_url?: string | null
          is_featured?: boolean | null
          name: string
          price: number
          sale_price?: number | null
          sku?: string | null
          slug: string
          stock_quantity?: number
          updated_at?: string
        }
        Update: {
          category_id?: string | null
          created_at?: string
          description?: string | null
          gallery_images?: string[] | null
          id?: string
          image_url?: string | null
          is_featured?: boolean | null
          name?: string
          price?: number
          sale_price?: number | null
          sku?: string | null
          slug?: string
          stock_quantity?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "products_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
        ]
      }
      professional_profiles: {
        Row: {
          availability_status: string | null
          bio: string | null
          created_at: string | null
          hourly_rate: number | null
          id: string
          portfolio_url: string | null
          rating: number | null
          service_categories: string[] | null
          skills: string[] | null
          title: string | null
          total_jobs: number | null
          updated_at: string | null
          user_id: string
          verified: boolean | null
        }
        Insert: {
          availability_status?: string | null
          bio?: string | null
          created_at?: string | null
          hourly_rate?: number | null
          id?: string
          portfolio_url?: string | null
          rating?: number | null
          service_categories?: string[] | null
          skills?: string[] | null
          title?: string | null
          total_jobs?: number | null
          updated_at?: string | null
          user_id: string
          verified?: boolean | null
        }
        Update: {
          availability_status?: string | null
          bio?: string | null
          created_at?: string | null
          hourly_rate?: number | null
          id?: string
          portfolio_url?: string | null
          rating?: number | null
          service_categories?: string[] | null
          skills?: string[] | null
          title?: string | null
          total_jobs?: number | null
          updated_at?: string | null
          user_id?: string
          verified?: boolean | null
        }
        Relationships: []
      }
      professionals: {
        Row: {
          avatar_url: string | null
          bio: string | null
          created_at: string
          id: string
          location: string | null
          name: string
          rating: number | null
          specialty: string | null
          title: string | null
          total_reviews: number | null
          updated_at: string
          user_id: string | null
          verified: boolean | null
        }
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          id?: string
          location?: string | null
          name: string
          rating?: number | null
          specialty?: string | null
          title?: string | null
          total_reviews?: number | null
          updated_at?: string
          user_id?: string | null
          verified?: boolean | null
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          id?: string
          location?: string | null
          name?: string
          rating?: number | null
          specialty?: string | null
          title?: string | null
          total_reviews?: number | null
          updated_at?: string
          user_id?: string | null
          verified?: boolean | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          age_group: string | null
          banner_url: string | null
          bio: string | null
          created_at: string | null
          current_state: string | null
          doctrine: string | null
          economic_class: string | null
          email: string | null
          financial_stress_points: string[] | null
          follower_count: number | null
          following_count: number | null
          id: string
          income_range: string | null
          is_private: boolean | null
          journey_progress: number[] | null
          last_activity: string | null
          learning_style: string | null
          location: string | null
          marital_status: string | null
          maturity_level: string | null
          post_count: number | null
          primary_role: Database["public"]["Enums"]["app_role"] | null
          status: string | null
          streak_count: number | null
          updated_at: string | null
          user_id: string
          website: string | null
        }
        Insert: {
          age_group?: string | null
          banner_url?: string | null
          bio?: string | null
          created_at?: string | null
          current_state?: string | null
          doctrine?: string | null
          economic_class?: string | null
          email?: string | null
          financial_stress_points?: string[] | null
          follower_count?: number | null
          following_count?: number | null
          id?: string
          income_range?: string | null
          is_private?: boolean | null
          journey_progress?: number[] | null
          last_activity?: string | null
          learning_style?: string | null
          location?: string | null
          marital_status?: string | null
          maturity_level?: string | null
          post_count?: number | null
          primary_role?: Database["public"]["Enums"]["app_role"] | null
          status?: string | null
          streak_count?: number | null
          updated_at?: string | null
          user_id: string
          website?: string | null
        }
        Update: {
          age_group?: string | null
          banner_url?: string | null
          bio?: string | null
          created_at?: string | null
          current_state?: string | null
          doctrine?: string | null
          economic_class?: string | null
          email?: string | null
          financial_stress_points?: string[] | null
          follower_count?: number | null
          following_count?: number | null
          id?: string
          income_range?: string | null
          is_private?: boolean | null
          journey_progress?: number[] | null
          last_activity?: string | null
          learning_style?: string | null
          location?: string | null
          marital_status?: string | null
          maturity_level?: string | null
          post_count?: number | null
          primary_role?: Database["public"]["Enums"]["app_role"] | null
          status?: string | null
          streak_count?: number | null
          updated_at?: string | null
          user_id?: string
          website?: string | null
        }
        Relationships: []
      }
      resource_permissions: {
        Row: {
          created_at: string | null
          granted_by: string
          id: string
          permission_level: Database["public"]["Enums"]["permission_level"]
          resource_id: string
          resource_type: Database["public"]["Enums"]["document_type"]
          user_id: string
        }
        Insert: {
          created_at?: string | null
          granted_by: string
          id?: string
          permission_level: Database["public"]["Enums"]["permission_level"]
          resource_id: string
          resource_type: Database["public"]["Enums"]["document_type"]
          user_id: string
        }
        Update: {
          created_at?: string | null
          granted_by?: string
          id?: string
          permission_level?: Database["public"]["Enums"]["permission_level"]
          resource_id?: string
          resource_type?: Database["public"]["Enums"]["document_type"]
          user_id?: string
        }
        Relationships: []
      }
      saved_content: {
        Row: {
          content_id: string
          content_type: string
          created_at: string
          id: string
          user_id: string
        }
        Insert: {
          content_id: string
          content_type: string
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          content_id?: string
          content_type?: string
          created_at?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      service_categories: {
        Row: {
          created_at: string | null
          description: string | null
          icon: string | null
          id: string
          name: string
          parent_category_id: string | null
          slug: string
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          icon?: string | null
          id?: string
          name: string
          parent_category_id?: string | null
          slug: string
        }
        Update: {
          created_at?: string | null
          description?: string | null
          icon?: string | null
          id?: string
          name?: string
          parent_category_id?: string | null
          slug?: string
        }
        Relationships: [
          {
            foreignKeyName: "service_categories_parent_category_id_fkey"
            columns: ["parent_category_id"]
            isOneToOne: false
            referencedRelation: "service_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      services: {
        Row: {
          created_at: string
          delivery_time_days: number | null
          description: string | null
          id: string
          images: string[] | null
          is_active: boolean | null
          price_starting: number | null
          professional_id: string
          specialty: string | null
          title: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          delivery_time_days?: number | null
          description?: string | null
          id?: string
          images?: string[] | null
          is_active?: boolean | null
          price_starting?: number | null
          professional_id: string
          specialty?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          delivery_time_days?: number | null
          description?: string | null
          id?: string
          images?: string[] | null
          is_active?: boolean | null
          price_starting?: number | null
          professional_id?: string
          specialty?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "services_professional_id_fkey"
            columns: ["professional_id"]
            isOneToOne: false
            referencedRelation: "professionals"
            referencedColumns: ["id"]
          },
        ]
      }
      social_posts: {
        Row: {
          comment_count: number | null
          content: string
          created_at: string
          id: string
          like_count: number | null
          media_urls: Json | null
          share_count: number | null
          updated_at: string
          user_id: string
          visibility: string
        }
        Insert: {
          comment_count?: number | null
          content: string
          created_at?: string
          id?: string
          like_count?: number | null
          media_urls?: Json | null
          share_count?: number | null
          updated_at?: string
          user_id: string
          visibility?: string
        }
        Update: {
          comment_count?: number | null
          content?: string
          created_at?: string
          id?: string
          like_count?: number | null
          media_urls?: Json | null
          share_count?: number | null
          updated_at?: string
          user_id?: string
          visibility?: string
        }
        Relationships: []
      }
      soulconnect_conversations: {
        Row: {
          created_at: string
          id: string
          match_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          match_id: string
        }
        Update: {
          created_at?: string
          id?: string
          match_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "soulconnect_conversations_match_id_fkey"
            columns: ["match_id"]
            isOneToOne: false
            referencedRelation: "soulconnect_matches"
            referencedColumns: ["id"]
          },
        ]
      }
      soulconnect_endorsements: {
        Row: {
          created_at: string
          endorsement_text: string
          endorser_church: string | null
          endorser_name: string
          endorser_title: string
          id: string
          profile_id: string
          verified: boolean | null
        }
        Insert: {
          created_at?: string
          endorsement_text: string
          endorser_church?: string | null
          endorser_name: string
          endorser_title: string
          id?: string
          profile_id: string
          verified?: boolean | null
        }
        Update: {
          created_at?: string
          endorsement_text?: string
          endorser_church?: string | null
          endorser_name?: string
          endorser_title?: string
          id?: string
          profile_id?: string
          verified?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "soulconnect_endorsements_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "soulconnect_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      soulconnect_matches: {
        Row: {
          compatibility_score: number | null
          created_at: string
          id: string
          interest_message: string | null
          matched_user_id: string
          status: string
          updated_at: string
          user_id: string
        }
        Insert: {
          compatibility_score?: number | null
          created_at?: string
          id?: string
          interest_message?: string | null
          matched_user_id: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          compatibility_score?: number | null
          created_at?: string
          id?: string
          interest_message?: string | null
          matched_user_id?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      soulconnect_messages: {
        Row: {
          content: string
          conversation_id: string
          created_at: string
          id: string
          message_type: string
          read_at: string | null
          scripture_reference: string | null
          sender_id: string
        }
        Insert: {
          content: string
          conversation_id: string
          created_at?: string
          id?: string
          message_type?: string
          read_at?: string | null
          scripture_reference?: string | null
          sender_id: string
        }
        Update: {
          content?: string
          conversation_id?: string
          created_at?: string
          id?: string
          message_type?: string
          read_at?: string | null
          scripture_reference?: string | null
          sender_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "soulconnect_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "soulconnect_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      soulconnect_prayer_requests: {
        Row: {
          created_at: string
          id: string
          is_answered: boolean | null
          match_id: string | null
          recipient_id: string
          request_text: string
          requester_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          is_answered?: boolean | null
          match_id?: string | null
          recipient_id: string
          request_text: string
          requester_id: string
        }
        Update: {
          created_at?: string
          id?: string
          is_answered?: boolean | null
          match_id?: string | null
          recipient_id?: string
          request_text?: string
          requester_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "soulconnect_prayer_requests_match_id_fkey"
            columns: ["match_id"]
            isOneToOne: false
            referencedRelation: "soulconnect_matches"
            referencedColumns: ["id"]
          },
        ]
      }
      soulconnect_profiles: {
        Row: {
          calling: string | null
          church_name: string | null
          created_at: string
          denomination: string | null
          family_vision: string | null
          id: string
          is_active: boolean
          lifestyle_preferences: Json | null
          maturity_badge: Database["public"]["Enums"]["maturity_level"]
          ministry_involvement: string | null
          readiness_tag: Database["public"]["Enums"]["readiness_status"]
          relationship_goals: string | null
          testimony: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          calling?: string | null
          church_name?: string | null
          created_at?: string
          denomination?: string | null
          family_vision?: string | null
          id?: string
          is_active?: boolean
          lifestyle_preferences?: Json | null
          maturity_badge?: Database["public"]["Enums"]["maturity_level"]
          ministry_involvement?: string | null
          readiness_tag?: Database["public"]["Enums"]["readiness_status"]
          relationship_goals?: string | null
          testimony?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          calling?: string | null
          church_name?: string | null
          created_at?: string
          denomination?: string | null
          family_vision?: string | null
          id?: string
          is_active?: boolean
          lifestyle_preferences?: Json | null
          maturity_badge?: Database["public"]["Enums"]["maturity_level"]
          ministry_involvement?: string | null
          readiness_tag?: Database["public"]["Enums"]["readiness_status"]
          relationship_goals?: string | null
          testimony?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      spreadsheets: {
        Row: {
          created_at: string | null
          data: Json | null
          folder_id: string | null
          id: string
          last_edited_by: string | null
          owner_id: string
          title: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          data?: Json | null
          folder_id?: string | null
          id?: string
          last_edited_by?: string | null
          owner_id: string
          title?: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          data?: Json | null
          folder_id?: string | null
          id?: string
          last_edited_by?: string | null
          owner_id?: string
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "spreadsheets_folder_id_fkey"
            columns: ["folder_id"]
            isOneToOne: false
            referencedRelation: "folders"
            referencedColumns: ["id"]
          },
        ]
      }
      sticky_notes: {
        Row: {
          alarm_at: string | null
          content: string
          created_at: string
          id: string
          is_expanded: boolean
          is_floating: boolean
          is_pinned: boolean
          list_type: string
          note_color: string
          position_x: number
          position_y: number
          synced_to_journal: boolean
          timer_seconds: number | null
          title: string
          updated_at: string
          user_id: string
        }
        Insert: {
          alarm_at?: string | null
          content?: string
          created_at?: string
          id?: string
          is_expanded?: boolean
          is_floating?: boolean
          is_pinned?: boolean
          list_type?: string
          note_color?: string
          position_x?: number
          position_y?: number
          synced_to_journal?: boolean
          timer_seconds?: number | null
          title?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          alarm_at?: string | null
          content?: string
          created_at?: string
          id?: string
          is_expanded?: boolean
          is_floating?: boolean
          is_pinned?: boolean
          list_type?: string
          note_color?: string
          position_x?: number
          position_y?: number
          synced_to_journal?: boolean
          timer_seconds?: number | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      stories: {
        Row: {
          chapter_number: number
          chapter_title: string
          content: string | null
          created_at: string
          id: string
          is_anonymous: boolean
          perspective_ai: string | null
          perspective_bad: string | null
          perspective_bible: string | null
          perspective_boc: string | null
          perspective_good: string | null
          perspective_reframe: string | null
          reflection_question: string | null
          updated_at: string
          user_id: string
          word_count: number | null
        }
        Insert: {
          chapter_number?: number
          chapter_title?: string
          content?: string | null
          created_at?: string
          id?: string
          is_anonymous?: boolean
          perspective_ai?: string | null
          perspective_bad?: string | null
          perspective_bible?: string | null
          perspective_boc?: string | null
          perspective_good?: string | null
          perspective_reframe?: string | null
          reflection_question?: string | null
          updated_at?: string
          user_id: string
          word_count?: number | null
        }
        Update: {
          chapter_number?: number
          chapter_title?: string
          content?: string | null
          created_at?: string
          id?: string
          is_anonymous?: boolean
          perspective_ai?: string | null
          perspective_bad?: string | null
          perspective_bible?: string | null
          perspective_boc?: string | null
          perspective_good?: string | null
          perspective_reframe?: string | null
          reflection_question?: string | null
          updated_at?: string
          user_id?: string
          word_count?: number | null
        }
        Relationships: []
      }
      stream_chats: {
        Row: {
          created_at: string
          id: string
          message: string
          stream_id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          message: string
          stream_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          message?: string
          stream_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "stream_chats_stream_id_fkey"
            columns: ["stream_id"]
            isOneToOne: false
            referencedRelation: "live_streams"
            referencedColumns: ["id"]
          },
        ]
      }
      user_badges: {
        Row: {
          badge_id: string
          earned_at: string
          id: string
          user_id: string
        }
        Insert: {
          badge_id: string
          earned_at?: string
          id?: string
          user_id: string
        }
        Update: {
          badge_id?: string
          earned_at?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_badges_badge_id_fkey"
            columns: ["badge_id"]
            isOneToOne: false
            referencedRelation: "badges"
            referencedColumns: ["id"]
          },
        ]
      }
      user_documents: {
        Row: {
          bucket_name: string
          document_type: string
          file_path: string
          id: string
          mime_type: string | null
          original_filename: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          uploaded_at: string
          user_id: string
        }
        Insert: {
          bucket_name: string
          document_type: string
          file_path: string
          id?: string
          mime_type?: string | null
          original_filename?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          uploaded_at?: string
          user_id: string
        }
        Update: {
          bucket_name?: string
          document_type?: string
          file_path?: string
          id?: string
          mime_type?: string | null
          original_filename?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          uploaded_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_habits_goals: {
        Row: {
          accountability_partner_id: string | null
          created_at: string | null
          description: string | null
          goal_name: string
          goal_type: string
          id: string
          is_active: boolean | null
          progress_data: Json | null
          reminders_enabled: boolean | null
          target_frequency: string | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          accountability_partner_id?: string | null
          created_at?: string | null
          description?: string | null
          goal_name: string
          goal_type: string
          id?: string
          is_active?: boolean | null
          progress_data?: Json | null
          reminders_enabled?: boolean | null
          target_frequency?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          accountability_partner_id?: string | null
          created_at?: string | null
          description?: string | null
          goal_name?: string
          goal_type?: string
          id?: string
          is_active?: boolean | null
          progress_data?: Json | null
          reminders_enabled?: boolean | null
          target_frequency?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_interests: {
        Row: {
          created_at: string | null
          id: string
          interest_id: string
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          interest_id: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          interest_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_interests_interest_id_fkey"
            columns: ["interest_id"]
            isOneToOne: false
            referencedRelation: "interests"
            referencedColumns: ["id"]
          },
        ]
      }
      user_journey: {
        Row: {
          created_at: string
          current_step: number
          id: string
          is_complete: boolean
          responses: Json
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          current_step?: number
          id?: string
          is_complete?: boolean
          responses?: Json
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          current_step?: number
          id?: string
          is_complete?: boolean
          responses?: Json
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_levels: {
        Row: {
          created_at: string
          experience_points: number | null
          id: string
          last_activity_date: string | null
          level: number | null
          streak_days: number | null
          total_points_earned: number | null
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          experience_points?: number | null
          id?: string
          last_activity_date?: string | null
          level?: number | null
          streak_days?: number | null
          total_points_earned?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          experience_points?: number | null
          id?: string
          last_activity_date?: string | null
          level?: number | null
          streak_days?: number | null
          total_points_earned?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_practice_completions: {
        Row: {
          completed_at: string
          id: string
          notes: string | null
          task_id: string | null
          user_id: string
        }
        Insert: {
          completed_at?: string
          id?: string
          notes?: string | null
          task_id?: string | null
          user_id: string
        }
        Update: {
          completed_at?: string
          id?: string
          notes?: string | null
          task_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_practice_completions_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "practice_tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      user_profiles_extended: {
        Row: {
          age_group: string | null
          audio_bible_preferred: boolean | null
          bible_familiarity: number | null
          communication_preference: string | null
          created_at: string | null
          current_state: string | null
          date_of_birth: string | null
          denomination: string | null
          doctrine: string | null
          economic_class: string | null
          family_status: string | null
          full_legal_name: string | null
          geographic_location: string | null
          government_id_type: string | null
          government_id_url: string | null
          id: string
          intellect_level: string | null
          interested_platforms: string[] | null
          is_minor: boolean | null
          life_perspective: string | null
          mailing_address: string | null
          marital_status: string | null
          maturity_level: number | null
          nationality: string | null
          parent_guardian_email: string | null
          parent_guardian_name: string | null
          parent_guardian_phone: string | null
          parental_consent_date: string | null
          parental_consent_url: string | null
          phone_number: string | null
          physical_address: string | null
          pledge_accepted_at: string | null
          pledge_level: number | null
          pledge_signature_url: string | null
          preferred_bible_version: string | null
          reading_style: string | null
          registration_completed: boolean | null
          registration_step: number | null
          secondary_id_type: string | null
          secondary_id_url: string | null
          service_preference: string | null
          spiritual_background: string | null
          updated_at: string | null
          user_id: string
          wlb_acquaintances_rating: number | null
          wlb_advocate_rating: number | null
          wlb_career_rating: number | null
          wlb_environment_rating: number | null
          wlb_faith_rating: number | null
          wlb_family_rating: number | null
          wlb_finance_rating: number | null
          wlb_relatives_rating: number | null
          wlb_self_rating: number | null
        }
        Insert: {
          age_group?: string | null
          audio_bible_preferred?: boolean | null
          bible_familiarity?: number | null
          communication_preference?: string | null
          created_at?: string | null
          current_state?: string | null
          date_of_birth?: string | null
          denomination?: string | null
          doctrine?: string | null
          economic_class?: string | null
          family_status?: string | null
          full_legal_name?: string | null
          geographic_location?: string | null
          government_id_type?: string | null
          government_id_url?: string | null
          id?: string
          intellect_level?: string | null
          interested_platforms?: string[] | null
          is_minor?: boolean | null
          life_perspective?: string | null
          mailing_address?: string | null
          marital_status?: string | null
          maturity_level?: number | null
          nationality?: string | null
          parent_guardian_email?: string | null
          parent_guardian_name?: string | null
          parent_guardian_phone?: string | null
          parental_consent_date?: string | null
          parental_consent_url?: string | null
          phone_number?: string | null
          physical_address?: string | null
          pledge_accepted_at?: string | null
          pledge_level?: number | null
          pledge_signature_url?: string | null
          preferred_bible_version?: string | null
          reading_style?: string | null
          registration_completed?: boolean | null
          registration_step?: number | null
          secondary_id_type?: string | null
          secondary_id_url?: string | null
          service_preference?: string | null
          spiritual_background?: string | null
          updated_at?: string | null
          user_id: string
          wlb_acquaintances_rating?: number | null
          wlb_advocate_rating?: number | null
          wlb_career_rating?: number | null
          wlb_environment_rating?: number | null
          wlb_faith_rating?: number | null
          wlb_family_rating?: number | null
          wlb_finance_rating?: number | null
          wlb_relatives_rating?: number | null
          wlb_self_rating?: number | null
        }
        Update: {
          age_group?: string | null
          audio_bible_preferred?: boolean | null
          bible_familiarity?: number | null
          communication_preference?: string | null
          created_at?: string | null
          current_state?: string | null
          date_of_birth?: string | null
          denomination?: string | null
          doctrine?: string | null
          economic_class?: string | null
          family_status?: string | null
          full_legal_name?: string | null
          geographic_location?: string | null
          government_id_type?: string | null
          government_id_url?: string | null
          id?: string
          intellect_level?: string | null
          interested_platforms?: string[] | null
          is_minor?: boolean | null
          life_perspective?: string | null
          mailing_address?: string | null
          marital_status?: string | null
          maturity_level?: number | null
          nationality?: string | null
          parent_guardian_email?: string | null
          parent_guardian_name?: string | null
          parent_guardian_phone?: string | null
          parental_consent_date?: string | null
          parental_consent_url?: string | null
          phone_number?: string | null
          physical_address?: string | null
          pledge_accepted_at?: string | null
          pledge_level?: number | null
          pledge_signature_url?: string | null
          preferred_bible_version?: string | null
          reading_style?: string | null
          registration_completed?: boolean | null
          registration_step?: number | null
          secondary_id_type?: string | null
          secondary_id_url?: string | null
          service_preference?: string | null
          spiritual_background?: string | null
          updated_at?: string | null
          user_id?: string
          wlb_acquaintances_rating?: number | null
          wlb_advocate_rating?: number | null
          wlb_career_rating?: number | null
          wlb_environment_rating?: number | null
          wlb_faith_rating?: number | null
          wlb_family_rating?: number | null
          wlb_finance_rating?: number | null
          wlb_relatives_rating?: number | null
          wlb_self_rating?: number | null
        }
        Relationships: []
      }
      user_relationships: {
        Row: {
          connection_id: string
          created_at: string | null
          id: string
          interaction_frequency_days: number | null
          last_interaction: string | null
          notes: string | null
          relationship_strength: number | null
          relationship_type: string
          updated_at: string | null
          user_id: string
        }
        Insert: {
          connection_id: string
          created_at?: string | null
          id?: string
          interaction_frequency_days?: number | null
          last_interaction?: string | null
          notes?: string | null
          relationship_strength?: number | null
          relationship_type?: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          connection_id?: string
          created_at?: string | null
          id?: string
          interaction_frequency_days?: number | null
          last_interaction?: string | null
          notes?: string | null
          relationship_strength?: number | null
          relationship_type?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      user_settings: {
        Row: {
          age_range: string | null
          ai_chat_analysis: boolean
          ai_journal_suggestions: boolean
          ai_micro_actions: boolean
          created_at: string
          dashboard_layout: string[] | null
          display_name: string | null
          gender: string | null
          id: string
          match_goals: boolean
          match_journal: boolean
          match_mission: boolean
          match_preference: string | null
          match_profession: boolean
          match_story: boolean
          mission: string | null
          notif_email_reminders: boolean
          notif_reminder_time: string | null
          notif_weekly_report: boolean
          profession: string | null
          subscription_plan: string
          updated_at: string
          user_id: string
        }
        Insert: {
          age_range?: string | null
          ai_chat_analysis?: boolean
          ai_journal_suggestions?: boolean
          ai_micro_actions?: boolean
          created_at?: string
          dashboard_layout?: string[] | null
          display_name?: string | null
          gender?: string | null
          id?: string
          match_goals?: boolean
          match_journal?: boolean
          match_mission?: boolean
          match_preference?: string | null
          match_profession?: boolean
          match_story?: boolean
          mission?: string | null
          notif_email_reminders?: boolean
          notif_reminder_time?: string | null
          notif_weekly_report?: boolean
          profession?: string | null
          subscription_plan?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          age_range?: string | null
          ai_chat_analysis?: boolean
          ai_journal_suggestions?: boolean
          ai_micro_actions?: boolean
          created_at?: string
          dashboard_layout?: string[] | null
          display_name?: string | null
          gender?: string | null
          id?: string
          match_goals?: boolean
          match_journal?: boolean
          match_mission?: boolean
          match_preference?: string | null
          match_profession?: boolean
          match_story?: boolean
          mission?: string | null
          notif_email_reminders?: boolean
          notif_reminder_time?: string | null
          notif_weekly_report?: boolean
          profession?: string | null
          subscription_plan?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_states: {
        Row: {
          ai_enabled: boolean | null
          created_at: string | null
          growth_stage: Database["public"]["Enums"]["growth_stage"]
          id: string
          last_check_in: string | null
          reason: string | null
          selected_provider: Database["public"]["Enums"]["ai_provider"] | null
          state: Database["public"]["Enums"]["user_state"]
          updated_at: string | null
          user_id: string
        }
        Insert: {
          ai_enabled?: boolean | null
          created_at?: string | null
          growth_stage?: Database["public"]["Enums"]["growth_stage"]
          id?: string
          last_check_in?: string | null
          reason?: string | null
          selected_provider?: Database["public"]["Enums"]["ai_provider"] | null
          state?: Database["public"]["Enums"]["user_state"]
          updated_at?: string | null
          user_id: string
        }
        Update: {
          ai_enabled?: boolean | null
          created_at?: string | null
          growth_stage?: Database["public"]["Enums"]["growth_stage"]
          id?: string
          last_check_in?: string | null
          reason?: string | null
          selected_provider?: Database["public"]["Enums"]["ai_provider"] | null
          state?: Database["public"]["Enums"]["user_state"]
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      video_analytics: {
        Row: {
          comments: number | null
          date: string
          id: string
          likes: number | null
          shares: number | null
          video_id: string
          views: number | null
          watch_time_seconds: number | null
        }
        Insert: {
          comments?: number | null
          date: string
          id?: string
          likes?: number | null
          shares?: number | null
          video_id: string
          views?: number | null
          watch_time_seconds?: number | null
        }
        Update: {
          comments?: number | null
          date?: string
          id?: string
          likes?: number | null
          shares?: number | null
          video_id?: string
          views?: number | null
          watch_time_seconds?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "video_analytics_video_id_fkey"
            columns: ["video_id"]
            isOneToOne: false
            referencedRelation: "videos"
            referencedColumns: ["id"]
          },
        ]
      }
      video_channels: {
        Row: {
          avatar_url: string | null
          banner_url: string | null
          channel_name: string
          created_at: string | null
          description: string | null
          handle: string
          id: string
          subscriber_count: number | null
          total_views: number | null
          updated_at: string | null
          user_id: string
          verified: boolean | null
        }
        Insert: {
          avatar_url?: string | null
          banner_url?: string | null
          channel_name: string
          created_at?: string | null
          description?: string | null
          handle: string
          id?: string
          subscriber_count?: number | null
          total_views?: number | null
          updated_at?: string | null
          user_id: string
          verified?: boolean | null
        }
        Update: {
          avatar_url?: string | null
          banner_url?: string | null
          channel_name?: string
          created_at?: string | null
          description?: string | null
          handle?: string
          id?: string
          subscriber_count?: number | null
          total_views?: number | null
          updated_at?: string | null
          user_id?: string
          verified?: boolean | null
        }
        Relationships: []
      }
      video_comments: {
        Row: {
          content: string
          created_at: string | null
          id: string
          is_moderated: boolean | null
          is_pinned: boolean | null
          like_count: number | null
          parent_comment_id: string | null
          updated_at: string | null
          user_id: string
          video_id: string
        }
        Insert: {
          content: string
          created_at?: string | null
          id?: string
          is_moderated?: boolean | null
          is_pinned?: boolean | null
          like_count?: number | null
          parent_comment_id?: string | null
          updated_at?: string | null
          user_id: string
          video_id: string
        }
        Update: {
          content?: string
          created_at?: string | null
          id?: string
          is_moderated?: boolean | null
          is_pinned?: boolean | null
          like_count?: number | null
          parent_comment_id?: string | null
          updated_at?: string | null
          user_id?: string
          video_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "video_comments_parent_comment_id_fkey"
            columns: ["parent_comment_id"]
            isOneToOne: false
            referencedRelation: "video_comments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "video_comments_video_id_fkey"
            columns: ["video_id"]
            isOneToOne: false
            referencedRelation: "videos"
            referencedColumns: ["id"]
          },
        ]
      }
      video_likes: {
        Row: {
          created_at: string | null
          id: string
          user_id: string
          video_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          user_id: string
          video_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          user_id?: string
          video_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "video_likes_video_id_fkey"
            columns: ["video_id"]
            isOneToOne: false
            referencedRelation: "videos"
            referencedColumns: ["id"]
          },
        ]
      }
      video_playlists: {
        Row: {
          created_at: string | null
          description: string | null
          id: string
          is_public: boolean | null
          title: string
          updated_at: string | null
          user_id: string
          video_count: number | null
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: string
          is_public?: boolean | null
          title: string
          updated_at?: string | null
          user_id: string
          video_count?: number | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: string
          is_public?: boolean | null
          title?: string
          updated_at?: string | null
          user_id?: string
          video_count?: number | null
        }
        Relationships: []
      }
      video_views: {
        Row: {
          completed: boolean | null
          created_at: string | null
          id: string
          video_id: string
          viewer_id: string | null
          watch_duration_seconds: number | null
        }
        Insert: {
          completed?: boolean | null
          created_at?: string | null
          id?: string
          video_id: string
          viewer_id?: string | null
          watch_duration_seconds?: number | null
        }
        Update: {
          completed?: boolean | null
          created_at?: string | null
          id?: string
          video_id?: string
          viewer_id?: string | null
          watch_duration_seconds?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "video_views_video_id_fkey"
            columns: ["video_id"]
            isOneToOne: false
            referencedRelation: "videos"
            referencedColumns: ["id"]
          },
        ]
      }
      videos: {
        Row: {
          category: string | null
          channel_id: string
          comment_count: number | null
          created_at: string | null
          description: string | null
          duration_seconds: number | null
          external_platform: string | null
          external_url: string | null
          external_video_id: string | null
          id: string
          like_count: number | null
          published_at: string | null
          tags: string[] | null
          thumbnail_url: string | null
          title: string
          updated_at: string | null
          video_source: string | null
          video_url: string
          view_count: number | null
          visibility: string | null
        }
        Insert: {
          category?: string | null
          channel_id: string
          comment_count?: number | null
          created_at?: string | null
          description?: string | null
          duration_seconds?: number | null
          external_platform?: string | null
          external_url?: string | null
          external_video_id?: string | null
          id?: string
          like_count?: number | null
          published_at?: string | null
          tags?: string[] | null
          thumbnail_url?: string | null
          title: string
          updated_at?: string | null
          video_source?: string | null
          video_url: string
          view_count?: number | null
          visibility?: string | null
        }
        Update: {
          category?: string | null
          channel_id?: string
          comment_count?: number | null
          created_at?: string | null
          description?: string | null
          duration_seconds?: number | null
          external_platform?: string | null
          external_url?: string | null
          external_video_id?: string | null
          id?: string
          like_count?: number | null
          published_at?: string | null
          tags?: string[] | null
          thumbnail_url?: string | null
          title?: string
          updated_at?: string | null
          video_source?: string | null
          video_url?: string
          view_count?: number | null
          visibility?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "videos_channel_id_fkey"
            columns: ["channel_id"]
            isOneToOne: false
            referencedRelation: "video_channels"
            referencedColumns: ["id"]
          },
        ]
      }
      voter_rolls: {
        Row: {
          ballot_id: string
          eligible: boolean
          has_voted: boolean
          id: string
          invited_at: string
          user_id: string
        }
        Insert: {
          ballot_id: string
          eligible?: boolean
          has_voted?: boolean
          id?: string
          invited_at?: string
          user_id: string
        }
        Update: {
          ballot_id?: string
          eligible?: boolean
          has_voted?: boolean
          id?: string
          invited_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "voter_rolls_ballot_id_fkey"
            columns: ["ballot_id"]
            isOneToOne: false
            referencedRelation: "ballots"
            referencedColumns: ["id"]
          },
        ]
      }
      votes: {
        Row: {
          ballot_id: string
          created_at: string
          id: string
          is_anonymous: boolean
          selection: Json
          user_id: string
          vote_hash: string
        }
        Insert: {
          ballot_id: string
          created_at?: string
          id?: string
          is_anonymous?: boolean
          selection: Json
          user_id: string
          vote_hash: string
        }
        Update: {
          ballot_id?: string
          created_at?: string
          id?: string
          is_anonymous?: boolean
          selection?: Json
          user_id?: string
          vote_hash?: string
        }
        Relationships: [
          {
            foreignKeyName: "votes_ballot_id_fkey"
            columns: ["ballot_id"]
            isOneToOne: false
            referencedRelation: "ballots"
            referencedColumns: ["id"]
          },
        ]
      }
      work_contracts: {
        Row: {
          client_id: string
          completed_at: string | null
          created_at: string | null
          escrow_status: string | null
          freelancer_id: string
          gig_id: string | null
          id: string
          milestones: Json | null
          payment_status: string | null
          terms: string | null
          total_amount: number
        }
        Insert: {
          client_id: string
          completed_at?: string | null
          created_at?: string | null
          escrow_status?: string | null
          freelancer_id: string
          gig_id?: string | null
          id?: string
          milestones?: Json | null
          payment_status?: string | null
          terms?: string | null
          total_amount: number
        }
        Update: {
          client_id?: string
          completed_at?: string | null
          created_at?: string | null
          escrow_status?: string | null
          freelancer_id?: string
          gig_id?: string | null
          id?: string
          milestones?: Json | null
          payment_status?: string | null
          terms?: string | null
          total_amount?: number
        }
        Relationships: [
          {
            foreignKeyName: "work_contracts_gig_id_fkey"
            columns: ["gig_id"]
            isOneToOne: false
            referencedRelation: "freelance_gigs"
            referencedColumns: ["id"]
          },
        ]
      }
      work_life_balance_selections: {
        Row: {
          body_rating: number | null
          created_at: string | null
          id: string
          soul_rating: number | null
          spirit_rating: number | null
          user_id: string
        }
        Insert: {
          body_rating?: number | null
          created_at?: string | null
          id?: string
          soul_rating?: number | null
          spirit_rating?: number | null
          user_id: string
        }
        Update: {
          body_rating?: number | null
          created_at?: string | null
          id?: string
          soul_rating?: number | null
          spirit_rating?: number | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "work_life_balance_selections_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      work_reviews: {
        Row: {
          comment: string | null
          communication: number | null
          contract_id: string | null
          created_at: string | null
          id: string
          professionalism: number | null
          rating: number | null
          reviewed_id: string
          reviewer_id: string
          work_quality: number | null
        }
        Insert: {
          comment?: string | null
          communication?: number | null
          contract_id?: string | null
          created_at?: string | null
          id?: string
          professionalism?: number | null
          rating?: number | null
          reviewed_id: string
          reviewer_id: string
          work_quality?: number | null
        }
        Update: {
          comment?: string | null
          communication?: number | null
          contract_id?: string | null
          created_at?: string | null
          id?: string
          professionalism?: number | null
          rating?: number | null
          reviewed_id?: string
          reviewer_id?: string
          work_quality?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "work_reviews_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "work_contracts"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      award_experience_points: {
        Args: {
          p_action_type: string
          p_description?: string
          p_points: number
          p_user_id: string
        }
        Returns: undefined
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      search_knowledge_base: {
        Args: { max_results?: number; search_query: string }
        Returns: {
          category: string
          content: string
          id: string
          relevance: number
          title: string
        }[]
      }
    }
    Enums: {
      ai_provider: "openai" | "deepseek" | "gemini" | "none"
      app_role:
        | "guest"
        | "believer"
        | "non_believer"
        | "professional"
        | "client"
        | "admin"
      ballot_status: "draft" | "active" | "closed" | "archived"
      chat_mode: "video" | "text"
      document_type: "document" | "spreadsheet" | "presentation" | "file"
      emotion_severity: "neutral" | "mild" | "moderate" | "high" | "crisis"
      emotion_type:
        | "joy"
        | "sadness"
        | "anger"
        | "fear"
        | "anxiety"
        | "hope"
        | "despair"
        | "neutral"
      group_role: "owner" | "admin" | "moderator" | "member"
      growth_stage: "groundwork" | "seedling" | "rooting" | "branching"
      maturity_level: "seeking" | "growing" | "persevering" | "thriving"
      permission_level: "view" | "comment" | "edit" | "owner"
      readiness_status: "fellowship" | "courtship" | "marriage_preparation"
      report_status: "pending" | "reviewed" | "resolved" | "dismissed"
      user_state: "thriving" | "persevering" | "neutral" | "challenged"
      vote_type:
        | "single_choice"
        | "multiple_choice"
        | "ranked_choice"
        | "approval"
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      ai_provider: ["openai", "deepseek", "gemini", "none"],
      app_role: [
        "guest",
        "believer",
        "non_believer",
        "professional",
        "client",
        "admin",
      ],
      ballot_status: ["draft", "active", "closed", "archived"],
      chat_mode: ["video", "text"],
      document_type: ["document", "spreadsheet", "presentation", "file"],
      emotion_severity: ["neutral", "mild", "moderate", "high", "crisis"],
      emotion_type: [
        "joy",
        "sadness",
        "anger",
        "fear",
        "anxiety",
        "hope",
        "despair",
        "neutral",
      ],
      group_role: ["owner", "admin", "moderator", "member"],
      growth_stage: ["groundwork", "seedling", "rooting", "branching"],
      maturity_level: ["seeking", "growing", "persevering", "thriving"],
      permission_level: ["view", "comment", "edit", "owner"],
      readiness_status: ["fellowship", "courtship", "marriage_preparation"],
      report_status: ["pending", "reviewed", "resolved", "dismissed"],
      user_state: ["thriving", "persevering", "neutral", "challenged"],
      vote_type: [
        "single_choice",
        "multiple_choice",
        "ranked_choice",
        "approval",
      ],
    },
  },
} as const
