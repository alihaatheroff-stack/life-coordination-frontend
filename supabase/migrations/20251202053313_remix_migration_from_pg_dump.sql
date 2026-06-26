CREATE EXTENSION IF NOT EXISTS "pg_graphql";
CREATE EXTENSION IF NOT EXISTS "pg_stat_statements";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS "plpgsql";
CREATE EXTENSION IF NOT EXISTS "supabase_vault";
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
--
-- PostgreSQL database dump
--


-- Dumped from database version 17.6
-- Dumped by pg_dump version 17.7

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: public; Type: SCHEMA; Schema: -; Owner: -
--



--
-- Name: ai_provider; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.ai_provider AS ENUM (
    'openai',
    'deepseek',
    'gemini',
    'none'
);


--
-- Name: app_role; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.app_role AS ENUM (
    'guest',
    'believer',
    'non_believer',
    'professional',
    'client',
    'admin'
);


--
-- Name: ballot_status; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.ballot_status AS ENUM (
    'draft',
    'active',
    'closed',
    'archived'
);


--
-- Name: chat_mode; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.chat_mode AS ENUM (
    'video',
    'text'
);


--
-- Name: document_type; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.document_type AS ENUM (
    'document',
    'spreadsheet',
    'presentation',
    'file'
);


--
-- Name: emotion_severity; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.emotion_severity AS ENUM (
    'neutral',
    'mild',
    'moderate',
    'high',
    'crisis'
);


--
-- Name: emotion_type; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.emotion_type AS ENUM (
    'joy',
    'sadness',
    'anger',
    'fear',
    'anxiety',
    'hope',
    'despair',
    'neutral'
);


--
-- Name: group_role; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.group_role AS ENUM (
    'owner',
    'admin',
    'moderator',
    'member'
);


--
-- Name: growth_stage; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.growth_stage AS ENUM (
    'groundwork',
    'seedling',
    'rooting',
    'branching'
);


--
-- Name: maturity_level; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.maturity_level AS ENUM (
    'seeking',
    'growing',
    'persevering',
    'thriving'
);


--
-- Name: permission_level; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.permission_level AS ENUM (
    'view',
    'comment',
    'edit',
    'owner'
);


--
-- Name: readiness_status; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.readiness_status AS ENUM (
    'fellowship',
    'courtship',
    'marriage_preparation'
);


--
-- Name: report_status; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.report_status AS ENUM (
    'pending',
    'reviewed',
    'resolved',
    'dismissed'
);


--
-- Name: user_state; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.user_state AS ENUM (
    'thriving',
    'persevering',
    'neutral',
    'challenged'
);


--
-- Name: vote_type; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public.vote_type AS ENUM (
    'single_choice',
    'multiple_choice',
    'ranked_choice',
    'approval'
);


--
-- Name: auto_add_forum_creator_as_owner(); Type: FUNCTION; Schema: public; Owner: -
--

CREATE FUNCTION public.auto_add_forum_creator_as_owner() RETURNS trigger
    LANGUAGE plpgsql SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
BEGIN
  INSERT INTO public.forum_members (forum_id, user_id, role)
  VALUES (NEW.id, NEW.created_by, 'owner');
  RETURN NEW;
END;
$$;


--
-- Name: auto_add_group_creator_as_owner(); Type: FUNCTION; Schema: public; Owner: -
--

CREATE FUNCTION public.auto_add_group_creator_as_owner() RETURNS trigger
    LANGUAGE plpgsql SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
BEGIN
  INSERT INTO public.group_members (group_id, user_id, role)
  VALUES (NEW.id, NEW.creator_id, 'owner');
  RETURN NEW;
END;
$$;


--
-- Name: award_experience_points(uuid, text, integer, text); Type: FUNCTION; Schema: public; Owner: -
--

CREATE FUNCTION public.award_experience_points(p_user_id uuid, p_action_type text, p_points integer, p_description text DEFAULT NULL::text) RETURNS void
    LANGUAGE plpgsql SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
DECLARE
  v_current_level INTEGER;
  v_current_xp INTEGER;
  v_new_xp INTEGER;
  v_new_level INTEGER;
BEGIN
  INSERT INTO experience_logs (user_id, action_type, points_earned, description)
  VALUES (p_user_id, p_action_type, p_points, p_description);

  INSERT INTO user_levels (user_id, experience_points, total_points_earned)
  VALUES (p_user_id, 0, 0)
  ON CONFLICT (user_id) DO NOTHING;

  SELECT level, experience_points INTO v_current_level, v_current_xp
  FROM user_levels WHERE user_id = p_user_id;

  v_new_xp := v_current_xp + p_points;
  v_new_level := FLOOR(v_new_xp / 100) + 1;

  UPDATE user_levels
  SET 
    experience_points = v_new_xp,
    total_points_earned = total_points_earned + p_points,
    level = v_new_level,
    updated_at = NOW()
  WHERE user_id = p_user_id;
END;
$$;


--
-- Name: handle_new_user(); Type: FUNCTION; Schema: public; Owner: -
--

CREATE FUNCTION public.handle_new_user() RETURNS trigger
    LANGUAGE plpgsql SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
BEGIN
  INSERT INTO public.profiles (user_id, email)
  VALUES (NEW.id, NEW.email);
  RETURN NEW;
END;
$$;


--
-- Name: has_role(uuid, public.app_role); Type: FUNCTION; Schema: public; Owner: -
--

CREATE FUNCTION public.has_role(_user_id uuid, _role public.app_role) RETURNS boolean
    LANGUAGE sql STABLE SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id AND role = _role
  )
$$;


--
-- Name: increment_video_views(); Type: FUNCTION; Schema: public; Owner: -
--

CREATE FUNCTION public.increment_video_views() RETURNS trigger
    LANGUAGE plpgsql SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
BEGIN
  UPDATE videos SET view_count = view_count + 1 WHERE id = NEW.video_id;
  UPDATE video_channels SET total_views = total_views + 1 
  WHERE id = (SELECT channel_id FROM videos WHERE id = NEW.video_id);
  RETURN NEW;
END;
$$;


--
-- Name: mark_voter_voted(); Type: FUNCTION; Schema: public; Owner: -
--

CREATE FUNCTION public.mark_voter_voted() RETURNS trigger
    LANGUAGE plpgsql SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
BEGIN
  UPDATE voter_rolls 
  SET has_voted = true 
  WHERE ballot_id = NEW.ballot_id AND user_id = NEW.user_id;
  
  -- Log the vote action
  INSERT INTO ballot_audit_log (ballot_id, action, performed_by, details)
  VALUES (
    NEW.ballot_id,
    'vote_cast',
    NEW.user_id,
    jsonb_build_object('is_anonymous', NEW.is_anonymous, 'timestamp', NOW())
  );
  
  RETURN NEW;
END;
$$;


--
-- Name: update_article_comment_count(); Type: FUNCTION; Schema: public; Owner: -
--

CREATE FUNCTION public.update_article_comment_count() RETURNS trigger
    LANGUAGE plpgsql SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE articles SET comment_count = comment_count + 1 WHERE id = NEW.article_id;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE articles SET comment_count = comment_count - 1 WHERE id = OLD.article_id;
  END IF;
  RETURN COALESCE(NEW, OLD);
END;
$$;


--
-- Name: update_article_like_count(); Type: FUNCTION; Schema: public; Owner: -
--

CREATE FUNCTION public.update_article_like_count() RETURNS trigger
    LANGUAGE plpgsql SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE articles SET like_count = like_count + 1 WHERE id = NEW.article_id;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE articles SET like_count = like_count - 1 WHERE id = OLD.article_id;
  END IF;
  RETURN COALESCE(NEW, OLD);
END;
$$;


--
-- Name: update_campaign_updated_at(); Type: FUNCTION; Schema: public; Owner: -
--

CREATE FUNCTION public.update_campaign_updated_at() RETURNS trigger
    LANGUAGE plpgsql
    SET search_path TO 'public'
    AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;


--
-- Name: update_forum_member_count(); Type: FUNCTION; Schema: public; Owner: -
--

CREATE FUNCTION public.update_forum_member_count() RETURNS trigger
    LANGUAGE plpgsql SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE forums SET member_count = member_count + 1 WHERE id = NEW.forum_id;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE forums SET member_count = member_count - 1 WHERE id = OLD.forum_id;
  END IF;
  RETURN COALESCE(NEW, OLD);
END;
$$;


--
-- Name: update_forum_post_count(); Type: FUNCTION; Schema: public; Owner: -
--

CREATE FUNCTION public.update_forum_post_count() RETURNS trigger
    LANGUAGE plpgsql SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE forums SET post_count = post_count + 1 WHERE id = NEW.forum_id;
    IF NEW.parent_id IS NOT NULL THEN
      UPDATE forum_posts SET reply_count = reply_count + 1 WHERE id = NEW.parent_id;
    END IF;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE forums SET post_count = post_count - 1 WHERE id = OLD.forum_id;
    IF OLD.parent_id IS NOT NULL THEN
      UPDATE forum_posts SET reply_count = reply_count - 1 WHERE id = OLD.parent_id;
    END IF;
  END IF;
  RETURN COALESCE(NEW, OLD);
END;
$$;


--
-- Name: update_forum_post_like_count(); Type: FUNCTION; Schema: public; Owner: -
--

CREATE FUNCTION public.update_forum_post_like_count() RETURNS trigger
    LANGUAGE plpgsql SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE forum_posts SET like_count = like_count + 1 WHERE id = NEW.post_id;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE forum_posts SET like_count = like_count - 1 WHERE id = OLD.post_id;
  END IF;
  RETURN COALESCE(NEW, OLD);
END;
$$;


--
-- Name: update_group_member_count(); Type: FUNCTION; Schema: public; Owner: -
--

CREATE FUNCTION public.update_group_member_count() RETURNS trigger
    LANGUAGE plpgsql SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE groups SET member_count = member_count + 1 WHERE id = NEW.group_id;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE groups SET member_count = member_count - 1 WHERE id = OLD.group_id;
  END IF;
  RETURN COALESCE(NEW, OLD);
END;
$$;


--
-- Name: update_group_post_comment_count(); Type: FUNCTION; Schema: public; Owner: -
--

CREATE FUNCTION public.update_group_post_comment_count() RETURNS trigger
    LANGUAGE plpgsql SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE group_posts SET comment_count = comment_count + 1 WHERE id = NEW.post_id;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE group_posts SET comment_count = comment_count - 1 WHERE id = OLD.post_id;
  END IF;
  RETURN COALESCE(NEW, OLD);
END;
$$;


--
-- Name: update_group_post_count(); Type: FUNCTION; Schema: public; Owner: -
--

CREATE FUNCTION public.update_group_post_count() RETURNS trigger
    LANGUAGE plpgsql SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE groups SET post_count = post_count + 1 WHERE id = NEW.group_id;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE groups SET post_count = post_count - 1 WHERE id = OLD.group_id;
  END IF;
  RETURN COALESCE(NEW, OLD);
END;
$$;


--
-- Name: update_group_post_like_count(); Type: FUNCTION; Schema: public; Owner: -
--

CREATE FUNCTION public.update_group_post_like_count() RETURNS trigger
    LANGUAGE plpgsql SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE group_posts SET like_count = like_count + 1 WHERE id = NEW.post_id;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE group_posts SET like_count = like_count - 1 WHERE id = OLD.post_id;
  END IF;
  RETURN COALESCE(NEW, OLD);
END;
$$;


--
-- Name: update_poll_vote_count(); Type: FUNCTION; Schema: public; Owner: -
--

CREATE FUNCTION public.update_poll_vote_count() RETURNS trigger
    LANGUAGE plpgsql SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE poll_options SET vote_count = vote_count + 1 WHERE id = NEW.option_id;
    UPDATE polls SET total_votes = total_votes + 1 WHERE id = NEW.poll_id;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE poll_options SET vote_count = vote_count - 1 WHERE id = OLD.option_id;
    UPDATE polls SET total_votes = total_votes - 1 WHERE id = OLD.poll_id;
  END IF;
  RETURN COALESCE(NEW, OLD);
END;
$$;


--
-- Name: update_post_comment_count(); Type: FUNCTION; Schema: public; Owner: -
--

CREATE FUNCTION public.update_post_comment_count() RETURNS trigger
    LANGUAGE plpgsql SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE social_posts SET comment_count = comment_count + 1 WHERE id = NEW.post_id;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE social_posts SET comment_count = comment_count - 1 WHERE id = OLD.post_id;
  END IF;
  RETURN COALESCE(NEW, OLD);
END;
$$;


--
-- Name: update_post_like_count(); Type: FUNCTION; Schema: public; Owner: -
--

CREATE FUNCTION public.update_post_like_count() RETURNS trigger
    LANGUAGE plpgsql SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE social_posts SET like_count = like_count + 1 WHERE id = NEW.post_id;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE social_posts SET like_count = like_count - 1 WHERE id = OLD.post_id;
  END IF;
  RETURN COALESCE(NEW, OLD);
END;
$$;


--
-- Name: update_post_share_count(); Type: FUNCTION; Schema: public; Owner: -
--

CREATE FUNCTION public.update_post_share_count() RETURNS trigger
    LANGUAGE plpgsql SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE social_posts SET share_count = share_count + 1 WHERE id = NEW.post_id;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE social_posts SET share_count = share_count - 1 WHERE id = OLD.post_id;
  END IF;
  RETURN COALESCE(NEW, OLD);
END;
$$;


--
-- Name: update_profile_counts(); Type: FUNCTION; Schema: public; Owner: -
--

CREATE FUNCTION public.update_profile_counts() RETURNS trigger
    LANGUAGE plpgsql SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    IF TG_TABLE_NAME = 'social_posts' THEN
      UPDATE profiles SET post_count = post_count + 1 WHERE user_id = NEW.user_id;
    ELSIF TG_TABLE_NAME = 'connections' AND NEW.status = 'accepted' THEN
      UPDATE profiles SET following_count = following_count + 1 WHERE user_id = NEW.follower_id;
      UPDATE profiles SET follower_count = follower_count + 1 WHERE user_id = NEW.following_id;
    END IF;
  ELSIF TG_OP = 'DELETE' THEN
    IF TG_TABLE_NAME = 'social_posts' THEN
      UPDATE profiles SET post_count = post_count - 1 WHERE user_id = OLD.user_id;
    ELSIF TG_TABLE_NAME = 'connections' AND OLD.status = 'accepted' THEN
      UPDATE profiles SET following_count = following_count - 1 WHERE user_id = OLD.follower_id;
      UPDATE profiles SET follower_count = follower_count - 1 WHERE user_id = OLD.following_id;
    END IF;
  ELSIF TG_OP = 'UPDATE' AND TG_TABLE_NAME = 'connections' THEN
    IF OLD.status != 'accepted' AND NEW.status = 'accepted' THEN
      UPDATE profiles SET following_count = following_count + 1 WHERE user_id = NEW.follower_id;
      UPDATE profiles SET follower_count = follower_count + 1 WHERE user_id = NEW.following_id;
    ELSIF OLD.status = 'accepted' AND NEW.status != 'accepted' THEN
      UPDATE profiles SET following_count = following_count - 1 WHERE user_id = NEW.follower_id;
      UPDATE profiles SET follower_count = follower_count - 1 WHERE user_id = NEW.following_id;
    END IF;
  END IF;
  RETURN COALESCE(NEW, OLD);
END;
$$;


--
-- Name: update_series_article_count(); Type: FUNCTION; Schema: public; Owner: -
--

CREATE FUNCTION public.update_series_article_count() RETURNS trigger
    LANGUAGE plpgsql SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
BEGIN
  IF TG_OP = 'INSERT' AND NEW.series_id IS NOT NULL THEN
    UPDATE content_series SET article_count = article_count + 1 WHERE id = NEW.series_id;
  ELSIF TG_OP = 'DELETE' AND OLD.series_id IS NOT NULL THEN
    UPDATE content_series SET article_count = article_count - 1 WHERE id = OLD.series_id;
  ELSIF TG_OP = 'UPDATE' THEN
    IF OLD.series_id IS NOT NULL AND NEW.series_id IS NULL THEN
      UPDATE content_series SET article_count = article_count - 1 WHERE id = OLD.series_id;
    ELSIF OLD.series_id IS NULL AND NEW.series_id IS NOT NULL THEN
      UPDATE content_series SET article_count = article_count + 1 WHERE id = NEW.series_id;
    ELSIF OLD.series_id IS NOT NULL AND NEW.series_id IS NOT NULL AND OLD.series_id != NEW.series_id THEN
      UPDATE content_series SET article_count = article_count - 1 WHERE id = OLD.series_id;
      UPDATE content_series SET article_count = article_count + 1 WHERE id = NEW.series_id;
    END IF;
  END IF;
  RETURN COALESCE(NEW, OLD);
END;
$$;


--
-- Name: update_stream_viewer_count(); Type: FUNCTION; Schema: public; Owner: -
--

CREATE FUNCTION public.update_stream_viewer_count() RETURNS trigger
    LANGUAGE plpgsql SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
BEGIN
  -- This would be called by a realtime presence system
  RETURN NEW;
END;
$$;


--
-- Name: update_subscriber_count(); Type: FUNCTION; Schema: public; Owner: -
--

CREATE FUNCTION public.update_subscriber_count() RETURNS trigger
    LANGUAGE plpgsql SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE video_channels SET subscriber_count = subscriber_count + 1 WHERE id = NEW.channel_id;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE video_channels SET subscriber_count = subscriber_count - 1 WHERE id = OLD.channel_id;
  END IF;
  RETURN COALESCE(NEW, OLD);
END;
$$;


--
-- Name: update_updated_at_column(); Type: FUNCTION; Schema: public; Owner: -
--

CREATE FUNCTION public.update_updated_at_column() RETURNS trigger
    LANGUAGE plpgsql SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;


--
-- Name: update_video_like_count(); Type: FUNCTION; Schema: public; Owner: -
--

CREATE FUNCTION public.update_video_like_count() RETURNS trigger
    LANGUAGE plpgsql SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE videos SET like_count = like_count + 1 WHERE id = NEW.video_id;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE videos SET like_count = like_count - 1 WHERE id = OLD.video_id;
  END IF;
  RETURN COALESCE(NEW, OLD);
END;
$$;


SET default_table_access_method = heap;

--
-- Name: accountability_partnerships; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.accountability_partnerships (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id_1 uuid NOT NULL,
    user_id_2 uuid NOT NULL,
    topic_id uuid,
    status text DEFAULT 'pending'::text NOT NULL,
    share_progress boolean DEFAULT false,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: activity_categories; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.activity_categories (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    name text NOT NULL,
    slug text NOT NULL,
    description text,
    icon text NOT NULL,
    color text NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: ad_campaigns; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.ad_campaigns (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    advertiser_id uuid NOT NULL,
    name text NOT NULL,
    status text DEFAULT 'draft'::text NOT NULL,
    ad_format text NOT NULL,
    headline text NOT NULL,
    description text,
    image_url text,
    target_url text NOT NULL,
    platform_sections text[] DEFAULT ARRAY['all'::text],
    geographic_targeting jsonb DEFAULT '{"regions": ["worldwide"]}'::jsonb,
    demographic_targeting jsonb DEFAULT '{}'::jsonb,
    daily_budget numeric(10,2),
    total_budget numeric(10,2),
    start_date timestamp with time zone,
    end_date timestamp with time zone,
    impressions_count integer DEFAULT 0,
    clicks_count integer DEFAULT 0,
    total_spent numeric(10,2) DEFAULT 0,
    reviewed_by uuid,
    reviewed_at timestamp with time zone,
    rejection_reason text,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now(),
    CONSTRAINT ad_campaigns_ad_format_check CHECK ((ad_format = ANY (ARRAY['native'::text, 'banner'::text, 'video'::text]))),
    CONSTRAINT ad_campaigns_status_check CHECK ((status = ANY (ARRAY['draft'::text, 'pending_review'::text, 'active'::text, 'paused'::text, 'completed'::text, 'rejected'::text])))
);


--
-- Name: ad_clicks; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.ad_clicks (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    banner_id text NOT NULL,
    campaign_id text,
    placement text NOT NULL,
    zone_id text NOT NULL,
    clicked_at timestamp with time zone DEFAULT now(),
    user_id uuid,
    session_id text
);


--
-- Name: ad_creative_assets; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.ad_creative_assets (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    campaign_id uuid NOT NULL,
    asset_type text NOT NULL,
    file_url text NOT NULL,
    width integer,
    height integer,
    file_size bigint,
    created_at timestamp with time zone DEFAULT now(),
    CONSTRAINT ad_creative_assets_asset_type_check CHECK ((asset_type = ANY (ARRAY['image'::text, 'video'::text, 'thumbnail'::text])))
);


--
-- Name: ad_impressions; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.ad_impressions (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    zone_id text NOT NULL,
    banner_id text NOT NULL,
    campaign_id text,
    placement text NOT NULL,
    context jsonb DEFAULT '{}'::jsonb,
    location jsonb DEFAULT '{}'::jsonb,
    created_at timestamp with time zone DEFAULT now()
);


--
-- Name: ad_views; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.ad_views (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    banner_id text NOT NULL,
    campaign_id text,
    placement text NOT NULL,
    zone_id text NOT NULL,
    viewed_at timestamp with time zone DEFAULT now(),
    user_id uuid,
    session_id text
);


--
-- Name: advertisers; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.advertisers (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    company_name text NOT NULL,
    website text,
    contact_email text NOT NULL,
    verified boolean DEFAULT false,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now()
);


--
-- Name: ai_check_ins; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.ai_check_ins (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    mood_rating integer,
    note text,
    ai_response_suggestion text,
    created_at timestamp with time zone DEFAULT now(),
    CONSTRAINT ai_check_ins_mood_rating_check CHECK (((mood_rating >= 1) AND (mood_rating <= 5)))
);


--
-- Name: ai_conversations; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.ai_conversations (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    messages jsonb DEFAULT '[]'::jsonb NOT NULL,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now()
);


--
-- Name: ai_nudges; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.ai_nudges (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    nudge_type text NOT NULL,
    target_user_id uuid,
    target_content_id uuid,
    message text NOT NULL,
    context jsonb,
    status text DEFAULT 'pending'::text,
    acted_on_at timestamp with time zone,
    created_at timestamp with time zone DEFAULT now(),
    expires_at timestamp with time zone DEFAULT (now() + '7 days'::interval)
);


--
-- Name: article_comments; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.article_comments (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    article_id uuid NOT NULL,
    user_id uuid NOT NULL,
    parent_id uuid,
    content text NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: article_likes; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.article_likes (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    article_id uuid NOT NULL,
    user_id uuid NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: article_views; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.article_views (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    article_id uuid NOT NULL,
    user_id uuid,
    session_id text,
    referrer text,
    user_agent text,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: articles; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.articles (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    series_id uuid,
    series_order integer,
    title text NOT NULL,
    slug text NOT NULL,
    excerpt text,
    content jsonb DEFAULT '{"type": "doc", "content": []}'::jsonb NOT NULL,
    cover_image_url text,
    tags text[] DEFAULT '{}'::text[],
    is_published boolean DEFAULT false,
    published_at timestamp with time zone,
    reading_time_minutes integer,
    view_count integer DEFAULT 0,
    like_count integer DEFAULT 0,
    comment_count integer DEFAULT 0,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: badges; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.badges (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    name text NOT NULL,
    description text NOT NULL,
    icon text NOT NULL,
    category text NOT NULL,
    rarity text DEFAULT 'common'::text,
    criteria jsonb NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT badges_category_check CHECK ((category = ANY (ARRAY['achievement'::text, 'milestone'::text, 'special'::text, 'rank'::text]))),
    CONSTRAINT badges_rarity_check CHECK ((rarity = ANY (ARRAY['common'::text, 'rare'::text, 'epic'::text, 'legendary'::text])))
);


--
-- Name: ballot_audit_log; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.ballot_audit_log (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    ballot_id uuid NOT NULL,
    action text NOT NULL,
    performed_by uuid,
    details jsonb,
    "timestamp" timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: ballot_discussions; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.ballot_discussions (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    ballot_id uuid NOT NULL,
    user_id uuid NOT NULL,
    content text NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: ballots; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.ballots (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    creator_id uuid NOT NULL,
    group_id uuid,
    title text NOT NULL,
    description text NOT NULL,
    vote_type public.vote_type DEFAULT 'single_choice'::public.vote_type NOT NULL,
    options jsonb NOT NULL,
    status public.ballot_status DEFAULT 'draft'::public.ballot_status NOT NULL,
    is_anonymous boolean DEFAULT false NOT NULL,
    show_live_results boolean DEFAULT false NOT NULL,
    allow_discussion boolean DEFAULT true NOT NULL,
    require_id_verification boolean DEFAULT true NOT NULL,
    open_date timestamp with time zone,
    close_date timestamp with time zone,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: bible_notes; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.bible_notes (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    verse_reference text NOT NULL,
    note_text text,
    highlight_color text DEFAULT 'yellow'::text,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: blocked_users; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.blocked_users (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    blocker_id uuid NOT NULL,
    blocked_id uuid NOT NULL,
    reason text,
    created_at timestamp with time zone DEFAULT now()
);


--
-- Name: bookings; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.bookings (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    instructor_id uuid NOT NULL,
    session_date timestamp with time zone NOT NULL,
    duration_minutes integer NOT NULL,
    status text DEFAULT 'pending'::text,
    notes text,
    created_at timestamp with time zone DEFAULT now()
);


--
-- Name: burnout_assessments; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.burnout_assessments (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    assessment_date timestamp with time zone DEFAULT now(),
    risk_level text NOT NULL,
    contributing_factors jsonb,
    ai_recommendation text,
    user_acknowledged boolean DEFAULT false,
    acknowledged_at timestamp with time zone,
    created_at timestamp with time zone DEFAULT now()
);


--
-- Name: calendar_integrations; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.calendar_integrations (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    provider text NOT NULL,
    oauth_tokens jsonb,
    sync_enabled boolean DEFAULT true,
    last_sync_at timestamp with time zone,
    sync_frequency_hours integer DEFAULT 24,
    burnout_detection_enabled boolean DEFAULT true,
    meeting_density_threshold integer DEFAULT 6,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now()
);


--
-- Name: calls; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.calls (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    type text NOT NULL,
    initiator_id uuid NOT NULL,
    participants jsonb DEFAULT '[]'::jsonb NOT NULL,
    started_at timestamp with time zone DEFAULT now(),
    ended_at timestamp with time zone,
    duration_seconds integer,
    CONSTRAINT calls_type_check CHECK ((type = ANY (ARRAY['voice'::text, 'video'::text])))
);


--
-- Name: campaign_updates; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.campaign_updates (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    campaign_id uuid NOT NULL,
    content text NOT NULL,
    media_urls jsonb DEFAULT '[]'::jsonb,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: cart_items; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.cart_items (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    product_id uuid,
    quantity integer DEFAULT 1 NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: categories; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.categories (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    name text NOT NULL,
    slug text NOT NULL,
    description text,
    image_url text,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: category_selections; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.category_selections (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    category text NOT NULL,
    subcategory text,
    created_at timestamp with time zone DEFAULT now()
);


--
-- Name: channel_subscriptions; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.channel_subscriptions (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    channel_id uuid NOT NULL,
    subscriber_id uuid NOT NULL,
    notifications_enabled boolean DEFAULT true,
    created_at timestamp with time zone DEFAULT now()
);


--
-- Name: chat_groups; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.chat_groups (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    name text NOT NULL,
    created_by uuid NOT NULL,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now()
);


--
-- Name: chat_messages; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.chat_messages (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    session_id uuid NOT NULL,
    sender_id uuid NOT NULL,
    message text NOT NULL,
    flagged boolean DEFAULT false,
    created_at timestamp with time zone DEFAULT now()
);


--
-- Name: chat_reports; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.chat_reports (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    reporter_id uuid NOT NULL,
    reported_id uuid NOT NULL,
    session_id uuid,
    reason text NOT NULL,
    description text,
    status public.report_status DEFAULT 'pending'::public.report_status,
    created_at timestamp with time zone DEFAULT now(),
    reviewed_at timestamp with time zone,
    reviewed_by uuid
);


--
-- Name: chat_sessions; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.chat_sessions (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user1_id uuid NOT NULL,
    user2_id uuid NOT NULL,
    mode public.chat_mode DEFAULT 'video'::public.chat_mode NOT NULL,
    started_at timestamp with time zone DEFAULT now(),
    ended_at timestamp with time zone,
    is_active boolean DEFAULT true
);


--
-- Name: community_posts; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.community_posts (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    title text NOT NULL,
    content text NOT NULL,
    doctrine text,
    is_anonymous boolean DEFAULT false,
    created_at timestamp with time zone DEFAULT now()
);


--
-- Name: conference_rooms; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.conference_rooms (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    host_id uuid NOT NULL,
    name text NOT NULL,
    password text,
    max_participants integer DEFAULT 100,
    recording_enabled boolean DEFAULT false,
    started_at timestamp with time zone DEFAULT now(),
    ended_at timestamp with time zone,
    participants jsonb DEFAULT '[]'::jsonb
);


--
-- Name: connections; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.connections (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    follower_id uuid NOT NULL,
    following_id uuid NOT NULL,
    status text DEFAULT 'pending'::text NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT connections_check CHECK ((follower_id <> following_id)),
    CONSTRAINT connections_status_check CHECK ((status = ANY (ARRAY['pending'::text, 'accepted'::text, 'rejected'::text, 'blocked'::text])))
);


--
-- Name: content_preferences; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.content_preferences (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    preference_type text NOT NULL,
    preference_value text NOT NULL,
    is_active boolean DEFAULT true,
    applies_to text[] DEFAULT ARRAY['news'::text, 'community'::text, 'shop'::text, 'events'::text],
    action text DEFAULT 'flag'::text,
    context_notes text,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now()
);


--
-- Name: content_series; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.content_series (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    title text NOT NULL,
    description text,
    slug text NOT NULL,
    cover_image_url text,
    is_published boolean DEFAULT false,
    article_count integer DEFAULT 0,
    total_views integer DEFAULT 0,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: crisis_events; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.crisis_events (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    emotional_event_id uuid,
    content_preview text NOT NULL,
    detected_keywords text[],
    moderator_notified boolean DEFAULT false,
    moderator_id uuid,
    user_contacted boolean DEFAULT false,
    resolution_notes text,
    resolved_at timestamp with time zone,
    created_at timestamp with time zone DEFAULT now()
);


--
-- Name: devotional_progress; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.devotional_progress (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    devotional_id uuid,
    completed boolean DEFAULT false,
    notes text,
    completed_at timestamp with time zone,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: devotional_topics; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.devotional_topics (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    topic_name text NOT NULL,
    description text,
    bible_verses jsonb DEFAULT '[]'::jsonb NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: devotionals; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.devotionals (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    title text NOT NULL,
    date date DEFAULT CURRENT_DATE NOT NULL,
    type text NOT NULL,
    state text NOT NULL,
    topic text NOT NULL,
    bible_verse text NOT NULL,
    message text NOT NULL,
    created_at timestamp with time zone DEFAULT now(),
    CONSTRAINT devotionals_type_check CHECK ((type = ANY (ARRAY['daily'::text, 'weekly'::text])))
);


--
-- Name: direct_messages; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.direct_messages (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    sender_id uuid NOT NULL,
    recipient_id uuid NOT NULL,
    content text NOT NULL,
    is_read boolean DEFAULT false,
    read_at timestamp with time zone,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: documents; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.documents (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    title text DEFAULT 'Untitled Document'::text NOT NULL,
    content jsonb DEFAULT '{"blocks": []}'::jsonb,
    folder_id uuid,
    owner_id uuid NOT NULL,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now(),
    last_edited_by uuid
);


--
-- Name: donation_campaigns; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.donation_campaigns (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    type text NOT NULL,
    title text NOT NULL,
    story text NOT NULL,
    goal_amount numeric(10,2) NOT NULL,
    current_amount numeric(10,2) DEFAULT 0 NOT NULL,
    status text DEFAULT 'pending'::text NOT NULL,
    image_url text,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT donation_campaigns_status_check CHECK ((status = ANY (ARRAY['pending'::text, 'active'::text, 'completed'::text, 'cancelled'::text]))),
    CONSTRAINT donation_campaigns_type_check CHECK ((type = ANY (ARRAY['personal'::text, 'project'::text])))
);


--
-- Name: donations; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.donations (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    campaign_id uuid NOT NULL,
    donor_id uuid NOT NULL,
    amount numeric(10,2) NOT NULL,
    message text,
    is_anonymous boolean DEFAULT false NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: drive_files; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.drive_files (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    name text NOT NULL,
    file_path text NOT NULL,
    file_type text NOT NULL,
    file_size bigint NOT NULL,
    folder_id uuid,
    owner_id uuid NOT NULL,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now()
);


--
-- Name: email_accounts; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.email_accounts (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    email_address text NOT NULL,
    storage_used_mb integer DEFAULT 0,
    created_at timestamp with time zone DEFAULT now()
);


--
-- Name: emails; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.emails (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    account_id uuid NOT NULL,
    from_address text NOT NULL,
    to_addresses text[] NOT NULL,
    cc_addresses text[],
    bcc_addresses text[],
    subject text,
    body text,
    attachments jsonb DEFAULT '[]'::jsonb,
    is_read boolean DEFAULT false,
    is_starred boolean DEFAULT false,
    folder text DEFAULT 'inbox'::text,
    created_at timestamp with time zone DEFAULT now()
);


--
-- Name: emotional_events; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.emotional_events (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    content_type text NOT NULL,
    content_id uuid,
    content_preview text,
    detected_emotion public.emotion_type NOT NULL,
    severity public.emotion_severity DEFAULT 'neutral'::public.emotion_severity NOT NULL,
    confidence_score numeric(3,2),
    analysis_summary text,
    requires_intervention boolean DEFAULT false,
    intervention_sent boolean DEFAULT false,
    intervention_response text,
    created_at timestamp with time zone DEFAULT now()
);


--
-- Name: endorsements; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.endorsements (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    endorser_id uuid NOT NULL,
    endorsed_id uuid NOT NULL,
    skill text NOT NULL,
    comment text,
    created_at timestamp with time zone DEFAULT now()
);


--
-- Name: event_reviews; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.event_reviews (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    event_id uuid NOT NULL,
    reviewer_id uuid NOT NULL,
    organizer_rating integer,
    event_rating integer,
    comment text,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT event_reviews_event_rating_check CHECK (((event_rating >= 1) AND (event_rating <= 5))),
    CONSTRAINT event_reviews_organizer_rating_check CHECK (((organizer_rating >= 1) AND (organizer_rating <= 5)))
);


--
-- Name: event_rsvps; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.event_rsvps (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    event_id uuid NOT NULL,
    user_id uuid NOT NULL,
    status text DEFAULT 'going'::text NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT event_rsvps_status_check CHECK ((status = ANY (ARRAY['going'::text, 'maybe'::text, 'not_going'::text])))
);


--
-- Name: events; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.events (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    creator_id uuid NOT NULL,
    title text NOT NULL,
    description text NOT NULL,
    category_id uuid NOT NULL,
    location_name text NOT NULL,
    location_address text,
    location_lat numeric,
    location_lng numeric,
    event_date timestamp with time zone NOT NULL,
    duration_minutes integer DEFAULT 60 NOT NULL,
    max_participants integer,
    is_public boolean DEFAULT true NOT NULL,
    require_id_verification boolean DEFAULT false NOT NULL,
    image_url text,
    status text DEFAULT 'upcoming'::text NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT events_status_check CHECK ((status = ANY (ARRAY['upcoming'::text, 'ongoing'::text, 'completed'::text, 'cancelled'::text])))
);


--
-- Name: experience_logs; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.experience_logs (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    action_type text NOT NULL,
    points_earned integer NOT NULL,
    description text,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: folders; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.folders (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    name text NOT NULL,
    parent_folder_id uuid,
    user_id uuid NOT NULL,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now()
);


--
-- Name: forum_members; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.forum_members (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    forum_id uuid NOT NULL,
    user_id uuid NOT NULL,
    role text DEFAULT 'member'::text,
    joined_at timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT forum_members_role_check CHECK ((role = ANY (ARRAY['owner'::text, 'moderator'::text, 'member'::text])))
);


--
-- Name: forum_post_reactions; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.forum_post_reactions (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    post_id uuid NOT NULL,
    user_id uuid NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: forum_posts; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.forum_posts (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    forum_id uuid NOT NULL,
    user_id uuid NOT NULL,
    parent_id uuid,
    title text,
    content text NOT NULL,
    is_anonymous boolean DEFAULT false,
    is_pinned boolean DEFAULT false,
    like_count integer DEFAULT 0,
    reply_count integer DEFAULT 0,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: forums; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.forums (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    name text NOT NULL,
    description text,
    category text NOT NULL,
    icon text,
    color text DEFAULT '#9b87f5'::text,
    post_count integer DEFAULT 0,
    member_count integer DEFAULT 0,
    is_private boolean DEFAULT false,
    created_by uuid,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: freelance_gigs; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.freelance_gigs (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    client_id uuid NOT NULL,
    freelancer_id uuid,
    category_id uuid,
    title text NOT NULL,
    description text NOT NULL,
    budget numeric NOT NULL,
    timeline text,
    status text DEFAULT 'open'::text,
    location text,
    is_remote boolean DEFAULT true,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now(),
    deadline timestamp with time zone
);


--
-- Name: group_members; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.group_members (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    group_id uuid NOT NULL,
    user_id uuid NOT NULL,
    role text DEFAULT 'member'::text,
    joined_at timestamp with time zone DEFAULT now()
);


--
-- Name: group_post_comments; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.group_post_comments (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    post_id uuid NOT NULL,
    user_id uuid NOT NULL,
    content text NOT NULL,
    parent_comment_id uuid,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: group_post_reactions; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.group_post_reactions (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    post_id uuid NOT NULL,
    user_id uuid NOT NULL,
    reaction_type text DEFAULT 'like'::text NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: group_posts; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.group_posts (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    group_id uuid NOT NULL,
    user_id uuid NOT NULL,
    title text,
    content text NOT NULL,
    media_urls jsonb DEFAULT '[]'::jsonb,
    is_pinned boolean DEFAULT false,
    like_count integer DEFAULT 0,
    comment_count integer DEFAULT 0,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: groups; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.groups (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    creator_id uuid NOT NULL,
    name text NOT NULL,
    description text,
    avatar_url text,
    banner_url text,
    visibility text DEFAULT 'public'::text NOT NULL,
    member_count integer DEFAULT 0,
    post_count integer DEFAULT 0,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT groups_visibility_check CHECK ((visibility = ANY (ARRAY['public'::text, 'private'::text, 'secret'::text])))
);


--
-- Name: id_verifications; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.id_verifications (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    id_type_1 text NOT NULL,
    id_file_1_path text NOT NULL,
    id_type_2 text,
    id_file_2_path text,
    verification_status text DEFAULT 'pending'::text,
    verified_at timestamp with time zone,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now()
);


--
-- Name: instructor_matches; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.instructor_matches (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    instructor_id uuid NOT NULL,
    match_score numeric(5,2),
    status text DEFAULT 'pending'::text,
    created_at timestamp with time zone DEFAULT now()
);


--
-- Name: instructors; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.instructors (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid,
    name text NOT NULL,
    specializations text[] NOT NULL,
    bio text,
    experience_years integer,
    rating numeric(3,2) DEFAULT 0,
    total_reviews integer DEFAULT 0,
    hourly_rate numeric(10,2),
    availability jsonb,
    certifications text[],
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now()
);


--
-- Name: interests; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.interests (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    name text NOT NULL,
    category text NOT NULL,
    created_at timestamp with time zone DEFAULT now()
);


--
-- Name: job_applications; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.job_applications (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    job_id uuid NOT NULL,
    applicant_id uuid NOT NULL,
    cover_letter text,
    resume_url text,
    status text DEFAULT 'pending'::text,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now()
);


--
-- Name: job_listings; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.job_listings (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    employer_id uuid NOT NULL,
    company_name text NOT NULL,
    "position" text NOT NULL,
    description text NOT NULL,
    requirements text,
    salary_range text,
    location text,
    job_type text DEFAULT 'remote'::text,
    category_id uuid,
    status text DEFAULT 'active'::text,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now(),
    deadline timestamp with time zone
);


--
-- Name: listen_in_settings; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.listen_in_settings (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    enabled boolean DEFAULT false,
    analyze_messages boolean DEFAULT true,
    analyze_posts boolean DEFAULT true,
    analyze_comments boolean DEFAULT true,
    receive_check_ins boolean DEFAULT true,
    notify_on_positive boolean DEFAULT false,
    last_intervention_at timestamp with time zone,
    intervention_frequency_hours integer DEFAULT 24,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now()
);


--
-- Name: live_streams; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.live_streams (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    title text NOT NULL,
    description text,
    thumbnail_url text,
    stream_key text NOT NULL,
    rtmp_url text,
    playback_url text,
    status text DEFAULT 'idle'::text,
    viewer_count integer DEFAULT 0,
    started_at timestamp with time zone,
    ended_at timestamp with time zone,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT live_streams_status_check CHECK ((status = ANY (ARRAY['idle'::text, 'live'::text, 'ended'::text])))
);


--
-- Name: marketplace_categories; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.marketplace_categories (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    name text NOT NULL,
    slug text NOT NULL,
    description text,
    icon text,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: marketplace_listings; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.marketplace_listings (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    seller_id uuid NOT NULL,
    category_id uuid,
    title text NOT NULL,
    description text NOT NULL,
    price numeric(10,2) NOT NULL,
    currency text DEFAULT 'USD'::text,
    type text DEFAULT 'product'::text,
    images jsonb DEFAULT '[]'::jsonb,
    status text DEFAULT 'active'::text,
    quantity integer DEFAULT 1,
    location text,
    tags text[] DEFAULT '{}'::text[],
    view_count integer DEFAULT 0,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT marketplace_listings_status_check CHECK ((status = ANY (ARRAY['draft'::text, 'active'::text, 'sold'::text, 'inactive'::text]))),
    CONSTRAINT marketplace_listings_type_check CHECK ((type = ANY (ARRAY['product'::text, 'service'::text, 'digital'::text])))
);


--
-- Name: marketplace_reviews; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.marketplace_reviews (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    listing_id uuid NOT NULL,
    reviewer_id uuid NOT NULL,
    rating integer NOT NULL,
    review text,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT marketplace_reviews_rating_check CHECK (((rating >= 1) AND (rating <= 5)))
);


--
-- Name: matching_preferences; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.matching_preferences (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    preferred_specializations text[],
    preferred_time_slots jsonb,
    budget_range jsonb,
    communication_style text,
    goals text,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now()
);


--
-- Name: media_library; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.media_library (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    file_name text NOT NULL,
    file_path text NOT NULL,
    file_type text NOT NULL,
    file_size bigint NOT NULL,
    mime_type text NOT NULL,
    width integer,
    height integer,
    alt_text text,
    caption text,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: message_threads; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.message_threads (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    participant1_id uuid NOT NULL,
    participant2_id uuid NOT NULL,
    last_message_at timestamp with time zone DEFAULT now() NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: messages; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.messages (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    sender_id uuid NOT NULL,
    recipient_id uuid,
    group_id uuid,
    content text NOT NULL,
    attachments jsonb DEFAULT '[]'::jsonb,
    read_at timestamp with time zone,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now()
);


--
-- Name: news_categories; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.news_categories (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    name text NOT NULL,
    slug text NOT NULL,
    description text,
    icon text NOT NULL,
    color text NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: news_celebrations; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.news_celebrations (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    submission_id uuid NOT NULL,
    user_id uuid NOT NULL,
    celebration_type text DEFAULT 'celebrate'::text NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT news_celebrations_celebration_type_check CHECK ((celebration_type = ANY (ARRAY['celebrate'::text, 'amen'::text, 'praise'::text, 'inspiring'::text])))
);


--
-- Name: news_comments; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.news_comments (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    submission_id uuid NOT NULL,
    user_id uuid NOT NULL,
    content text NOT NULL,
    is_approved boolean DEFAULT true,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: news_submissions; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.news_submissions (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    category_id uuid NOT NULL,
    title text NOT NULL,
    content text NOT NULL,
    summary text,
    media_urls jsonb DEFAULT '[]'::jsonb,
    status text DEFAULT 'draft'::text NOT NULL,
    visibility text DEFAULT 'public'::text NOT NULL,
    is_featured boolean DEFAULT false,
    is_spotlight boolean DEFAULT false,
    is_verified_testimony boolean DEFAULT false,
    moderated_by uuid,
    moderated_at timestamp with time zone,
    moderation_notes text,
    published_at timestamp with time zone,
    views_count integer DEFAULT 0,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT news_submissions_status_check CHECK ((status = ANY (ARRAY['draft'::text, 'pending'::text, 'approved'::text, 'rejected'::text, 'published'::text]))),
    CONSTRAINT news_submissions_visibility_check CHECK ((visibility = ANY (ARRAY['public'::text, 'jn_community'::text])))
);


--
-- Name: office_members; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.office_members (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    office_id uuid NOT NULL,
    professional_id uuid NOT NULL,
    role text NOT NULL,
    is_admin boolean DEFAULT false,
    joined_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: offices; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.offices (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    name text NOT NULL,
    description text,
    logo_url text,
    location text,
    website_url text,
    specialty text,
    enterprise_tier boolean DEFAULT false,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: partnership_messages; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.partnership_messages (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    partnership_id uuid,
    sender_id uuid NOT NULL,
    message text NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: pet_profiles; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.pet_profiles (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    owner_id uuid NOT NULL,
    name text NOT NULL,
    species text NOT NULL,
    breed text,
    age_years integer,
    personality text,
    story text,
    photo_url text,
    is_featured boolean DEFAULT false,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: platform_connections; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.platform_connections (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    platform_name text NOT NULL,
    platform_data jsonb,
    is_connected boolean DEFAULT false,
    last_synced timestamp with time zone,
    created_at timestamp with time zone DEFAULT now()
);


--
-- Name: playlist_items; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.playlist_items (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    playlist_id uuid NOT NULL,
    video_id uuid NOT NULL,
    "position" integer NOT NULL,
    created_at timestamp with time zone DEFAULT now()
);


--
-- Name: pledges; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.pledges (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    amount numeric(10,2) NOT NULL,
    frequency text NOT NULL,
    status text DEFAULT 'active'::text,
    payment_method jsonb,
    next_payment_date timestamp with time zone,
    created_at timestamp with time zone DEFAULT now()
);


--
-- Name: poll_options; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.poll_options (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    poll_id uuid NOT NULL,
    option_text text NOT NULL,
    vote_count integer DEFAULT 0,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: poll_votes; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.poll_votes (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    poll_id uuid NOT NULL,
    option_id uuid NOT NULL,
    user_id uuid NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: polls; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.polls (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    title text NOT NULL,
    description text,
    is_anonymous boolean DEFAULT false,
    is_multiple_choice boolean DEFAULT false,
    expires_at timestamp with time zone,
    total_votes integer DEFAULT 0,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: post_comments; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.post_comments (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    post_id uuid NOT NULL,
    user_id uuid NOT NULL,
    content text NOT NULL,
    parent_comment_id uuid,
    like_count integer DEFAULT 0,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: post_reactions; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.post_reactions (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    post_id uuid NOT NULL,
    user_id uuid NOT NULL,
    reaction_type text DEFAULT 'like'::text NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT post_reactions_reaction_type_check CHECK ((reaction_type = ANY (ARRAY['like'::text, 'love'::text, 'celebrate'::text, 'support'::text, 'insightful'::text])))
);


--
-- Name: post_shares; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.post_shares (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    post_id uuid NOT NULL,
    user_id uuid NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: practice_tasks; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.practice_tasks (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    topic_id uuid,
    task_description text NOT NULL,
    task_type text DEFAULT 'general'::text NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: presentations; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.presentations (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    title text DEFAULT 'Untitled Presentation'::text NOT NULL,
    slides jsonb DEFAULT '[]'::jsonb,
    folder_id uuid,
    owner_id uuid NOT NULL,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now(),
    last_edited_by uuid
);


--
-- Name: products; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.products (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    name text NOT NULL,
    slug text NOT NULL,
    description text,
    price numeric(10,2) NOT NULL,
    sale_price numeric(10,2),
    category_id uuid,
    image_url text,
    gallery_images text[],
    stock_quantity integer DEFAULT 0 NOT NULL,
    sku text,
    is_featured boolean DEFAULT false,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: professional_profiles; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.professional_profiles (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    title text,
    bio text,
    skills text[],
    hourly_rate numeric,
    portfolio_url text,
    service_categories uuid[] DEFAULT '{}'::uuid[],
    availability_status text DEFAULT 'available'::text,
    rating numeric DEFAULT 0,
    total_jobs integer DEFAULT 0,
    verified boolean DEFAULT false,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now()
);


--
-- Name: professionals; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.professionals (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid,
    name text NOT NULL,
    title text,
    bio text,
    avatar_url text,
    specialty text,
    rating numeric DEFAULT 0,
    total_reviews integer DEFAULT 0,
    location text,
    verified boolean DEFAULT false,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: profiles; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.profiles (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    email text,
    age_group text,
    marital_status text,
    doctrine text,
    maturity_level text,
    economic_class text,
    current_state text,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now(),
    income_range text,
    financial_stress_points text[],
    learning_style text,
    primary_role public.app_role,
    bio text,
    banner_url text,
    location text,
    website text,
    is_private boolean DEFAULT false,
    follower_count integer DEFAULT 0,
    following_count integer DEFAULT 0,
    post_count integer DEFAULT 0,
    journey_progress integer[] DEFAULT '{}'::integer[],
    streak_count integer DEFAULT 0,
    last_activity timestamp with time zone,
    CONSTRAINT profiles_age_group_check CHECK ((age_group = ANY (ARRAY['infant'::text, 'toddler'::text, 'under_12'::text, '13_plus'::text, 'young_adult'::text, 'adult'::text, 'elder'::text]))),
    CONSTRAINT profiles_current_state_check CHECK ((current_state = ANY (ARRAY['thriving'::text, 'persevering'::text, 'neutral'::text, 'challenged'::text]))),
    CONSTRAINT profiles_economic_class_check CHECK ((economic_class = ANY (ARRAY['homeless'::text, 'low_income'::text, 'middle_class'::text, 'upper_class'::text, 'luxury'::text]))),
    CONSTRAINT profiles_marital_status_check CHECK ((marital_status = ANY (ARRAY['single'::text, 'married'::text, 'divorced'::text, 'unsure'::text]))),
    CONSTRAINT profiles_maturity_level_check CHECK ((maturity_level = ANY (ARRAY['seeker'::text, 'new_believer'::text, 'growing'::text, 'mature'::text, 'leader'::text])))
);


--
-- Name: resource_permissions; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.resource_permissions (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    resource_id uuid NOT NULL,
    resource_type public.document_type NOT NULL,
    user_id uuid NOT NULL,
    permission_level public.permission_level NOT NULL,
    granted_by uuid NOT NULL,
    created_at timestamp with time zone DEFAULT now()
);


--
-- Name: saved_content; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.saved_content (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    content_type text NOT NULL,
    content_id uuid NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT saved_content_content_type_check CHECK ((content_type = ANY (ARRAY['post'::text, 'group_post'::text, 'forum_post'::text, 'poll'::text])))
);


--
-- Name: service_categories; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.service_categories (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    name text NOT NULL,
    slug text NOT NULL,
    icon text,
    description text,
    parent_category_id uuid,
    created_at timestamp with time zone DEFAULT now()
);


--
-- Name: services; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.services (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    professional_id uuid NOT NULL,
    title text NOT NULL,
    description text,
    specialty text,
    price_starting numeric,
    delivery_time_days integer,
    images text[],
    is_active boolean DEFAULT true,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: social_posts; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.social_posts (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    content text NOT NULL,
    media_urls jsonb DEFAULT '[]'::jsonb,
    visibility text DEFAULT 'public'::text NOT NULL,
    like_count integer DEFAULT 0,
    comment_count integer DEFAULT 0,
    share_count integer DEFAULT 0,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT social_posts_visibility_check CHECK ((visibility = ANY (ARRAY['public'::text, 'connections'::text, 'private'::text])))
);


--
-- Name: soulconnect_conversations; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.soulconnect_conversations (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    match_id uuid NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: soulconnect_endorsements; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.soulconnect_endorsements (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    profile_id uuid NOT NULL,
    endorser_name text NOT NULL,
    endorser_title text NOT NULL,
    endorser_church text,
    endorsement_text text NOT NULL,
    verified boolean DEFAULT false,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: soulconnect_matches; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.soulconnect_matches (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    matched_user_id uuid NOT NULL,
    compatibility_score integer,
    status text DEFAULT 'pending'::text NOT NULL,
    interest_message text,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT soulconnect_matches_compatibility_score_check CHECK (((compatibility_score >= 0) AND (compatibility_score <= 100))),
    CONSTRAINT soulconnect_matches_status_check CHECK ((status = ANY (ARRAY['pending'::text, 'accepted'::text, 'declined'::text, 'blocked'::text])))
);


--
-- Name: soulconnect_messages; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.soulconnect_messages (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    conversation_id uuid NOT NULL,
    sender_id uuid NOT NULL,
    message_type text DEFAULT 'text'::text NOT NULL,
    content text NOT NULL,
    scripture_reference text,
    read_at timestamp with time zone,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT soulconnect_messages_message_type_check CHECK ((message_type = ANY (ARRAY['text'::text, 'prayer'::text, 'verse'::text, 'playdate'::text])))
);


--
-- Name: soulconnect_prayer_requests; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.soulconnect_prayer_requests (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    requester_id uuid NOT NULL,
    recipient_id uuid NOT NULL,
    match_id uuid,
    request_text text NOT NULL,
    is_answered boolean DEFAULT false,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: soulconnect_profiles; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.soulconnect_profiles (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    calling text,
    ministry_involvement text,
    family_vision text,
    testimony text,
    maturity_badge public.maturity_level DEFAULT 'growing'::public.maturity_level NOT NULL,
    readiness_tag public.readiness_status DEFAULT 'fellowship'::public.readiness_status NOT NULL,
    denomination text,
    church_name text,
    lifestyle_preferences jsonb DEFAULT '{}'::jsonb,
    relationship_goals text,
    is_active boolean DEFAULT true NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: spreadsheets; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.spreadsheets (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    title text DEFAULT 'Untitled Spreadsheet'::text NOT NULL,
    data jsonb DEFAULT '{}'::jsonb,
    folder_id uuid,
    owner_id uuid NOT NULL,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now(),
    last_edited_by uuid
);


--
-- Name: stream_chats; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.stream_chats (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    stream_id uuid NOT NULL,
    user_id uuid NOT NULL,
    message text NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: user_badges; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.user_badges (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    badge_id uuid NOT NULL,
    earned_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: user_habits_goals; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.user_habits_goals (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    goal_type text NOT NULL,
    goal_name text NOT NULL,
    description text,
    target_frequency text,
    is_active boolean DEFAULT true,
    reminders_enabled boolean DEFAULT true,
    accountability_partner_id uuid,
    progress_data jsonb DEFAULT '{}'::jsonb,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now()
);


--
-- Name: user_interests; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.user_interests (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    interest_id uuid NOT NULL,
    created_at timestamp with time zone DEFAULT now()
);


--
-- Name: user_levels; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.user_levels (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    level integer DEFAULT 1,
    experience_points integer DEFAULT 0,
    total_points_earned integer DEFAULT 0,
    streak_days integer DEFAULT 0,
    last_activity_date date,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: user_practice_completions; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.user_practice_completions (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    task_id uuid,
    completed_at timestamp with time zone DEFAULT now() NOT NULL,
    notes text
);


--
-- Name: user_relationships; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.user_relationships (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    connection_id uuid NOT NULL,
    relationship_type text DEFAULT 'friend'::text NOT NULL,
    relationship_strength integer DEFAULT 50,
    last_interaction timestamp with time zone,
    interaction_frequency_days integer,
    notes text,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now(),
    CONSTRAINT user_relationships_check CHECK ((user_id <> connection_id))
);


--
-- Name: user_roles; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.user_roles (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    role public.app_role NOT NULL,
    created_at timestamp with time zone DEFAULT now()
);


--
-- Name: user_states; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.user_states (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    state public.user_state DEFAULT 'neutral'::public.user_state NOT NULL,
    reason text,
    growth_stage public.growth_stage DEFAULT 'groundwork'::public.growth_stage NOT NULL,
    last_check_in timestamp with time zone,
    ai_enabled boolean DEFAULT true,
    selected_provider public.ai_provider DEFAULT 'gemini'::public.ai_provider,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now()
);


--
-- Name: video_analytics; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.video_analytics (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    video_id uuid NOT NULL,
    date date NOT NULL,
    views integer DEFAULT 0,
    watch_time_seconds integer DEFAULT 0,
    likes integer DEFAULT 0,
    comments integer DEFAULT 0,
    shares integer DEFAULT 0
);


--
-- Name: video_channels; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.video_channels (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    channel_name text NOT NULL,
    handle text NOT NULL,
    description text,
    avatar_url text,
    banner_url text,
    subscriber_count integer DEFAULT 0,
    total_views integer DEFAULT 0,
    verified boolean DEFAULT false,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now()
);


--
-- Name: video_comments; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.video_comments (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    video_id uuid NOT NULL,
    user_id uuid NOT NULL,
    parent_comment_id uuid,
    content text NOT NULL,
    like_count integer DEFAULT 0,
    is_pinned boolean DEFAULT false,
    is_moderated boolean DEFAULT false,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now()
);


--
-- Name: video_likes; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.video_likes (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    video_id uuid NOT NULL,
    user_id uuid NOT NULL,
    created_at timestamp with time zone DEFAULT now()
);


--
-- Name: video_playlists; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.video_playlists (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    title text NOT NULL,
    description text,
    is_public boolean DEFAULT true,
    video_count integer DEFAULT 0,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now()
);


--
-- Name: video_views; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.video_views (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    video_id uuid NOT NULL,
    viewer_id uuid,
    watch_duration_seconds integer DEFAULT 0,
    completed boolean DEFAULT false,
    created_at timestamp with time zone DEFAULT now()
);


--
-- Name: videos; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.videos (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    channel_id uuid NOT NULL,
    title text NOT NULL,
    description text,
    thumbnail_url text,
    video_url text NOT NULL,
    duration_seconds integer,
    visibility text DEFAULT 'public'::text,
    category text,
    tags text[],
    view_count integer DEFAULT 0,
    like_count integer DEFAULT 0,
    comment_count integer DEFAULT 0,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now(),
    published_at timestamp with time zone DEFAULT now()
);


--
-- Name: voter_rolls; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.voter_rolls (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    ballot_id uuid NOT NULL,
    user_id uuid NOT NULL,
    eligible boolean DEFAULT true NOT NULL,
    has_voted boolean DEFAULT false NOT NULL,
    invited_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: votes; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.votes (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    ballot_id uuid NOT NULL,
    user_id uuid NOT NULL,
    selection jsonb NOT NULL,
    is_anonymous boolean DEFAULT false NOT NULL,
    vote_hash text NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);


--
-- Name: work_contracts; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.work_contracts (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    gig_id uuid,
    client_id uuid NOT NULL,
    freelancer_id uuid NOT NULL,
    terms text,
    milestones jsonb DEFAULT '[]'::jsonb,
    total_amount numeric NOT NULL,
    escrow_status text DEFAULT 'pending'::text,
    payment_status text DEFAULT 'pending'::text,
    created_at timestamp with time zone DEFAULT now(),
    completed_at timestamp with time zone
);


--
-- Name: work_life_balance_selections; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.work_life_balance_selections (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    spirit_rating integer,
    soul_rating integer,
    body_rating integer,
    created_at timestamp with time zone DEFAULT now(),
    CONSTRAINT work_life_balance_selections_body_rating_check CHECK (((body_rating >= 1) AND (body_rating <= 10))),
    CONSTRAINT work_life_balance_selections_soul_rating_check CHECK (((soul_rating >= 1) AND (soul_rating <= 10))),
    CONSTRAINT work_life_balance_selections_spirit_rating_check CHECK (((spirit_rating >= 1) AND (spirit_rating <= 10)))
);


--
-- Name: work_reviews; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.work_reviews (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    reviewer_id uuid NOT NULL,
    reviewed_id uuid NOT NULL,
    contract_id uuid,
    rating integer,
    work_quality integer,
    professionalism integer,
    communication integer,
    comment text,
    created_at timestamp with time zone DEFAULT now(),
    CONSTRAINT work_reviews_communication_check CHECK (((communication >= 1) AND (communication <= 5))),
    CONSTRAINT work_reviews_professionalism_check CHECK (((professionalism >= 1) AND (professionalism <= 5))),
    CONSTRAINT work_reviews_rating_check CHECK (((rating >= 1) AND (rating <= 5))),
    CONSTRAINT work_reviews_work_quality_check CHECK (((work_quality >= 1) AND (work_quality <= 5)))
);


--
-- Name: accountability_partnerships accountability_partnerships_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.accountability_partnerships
    ADD CONSTRAINT accountability_partnerships_pkey PRIMARY KEY (id);


--
-- Name: activity_categories activity_categories_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.activity_categories
    ADD CONSTRAINT activity_categories_pkey PRIMARY KEY (id);


--
-- Name: activity_categories activity_categories_slug_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.activity_categories
    ADD CONSTRAINT activity_categories_slug_key UNIQUE (slug);


--
-- Name: ad_campaigns ad_campaigns_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.ad_campaigns
    ADD CONSTRAINT ad_campaigns_pkey PRIMARY KEY (id);


--
-- Name: ad_clicks ad_clicks_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.ad_clicks
    ADD CONSTRAINT ad_clicks_pkey PRIMARY KEY (id);


--
-- Name: ad_creative_assets ad_creative_assets_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.ad_creative_assets
    ADD CONSTRAINT ad_creative_assets_pkey PRIMARY KEY (id);


--
-- Name: ad_impressions ad_impressions_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.ad_impressions
    ADD CONSTRAINT ad_impressions_pkey PRIMARY KEY (id);


--
-- Name: ad_views ad_views_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.ad_views
    ADD CONSTRAINT ad_views_pkey PRIMARY KEY (id);


--
-- Name: advertisers advertisers_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.advertisers
    ADD CONSTRAINT advertisers_pkey PRIMARY KEY (id);


--
-- Name: ai_check_ins ai_check_ins_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.ai_check_ins
    ADD CONSTRAINT ai_check_ins_pkey PRIMARY KEY (id);


--
-- Name: ai_conversations ai_conversations_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.ai_conversations
    ADD CONSTRAINT ai_conversations_pkey PRIMARY KEY (id);


--
-- Name: ai_nudges ai_nudges_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.ai_nudges
    ADD CONSTRAINT ai_nudges_pkey PRIMARY KEY (id);


--
-- Name: article_comments article_comments_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.article_comments
    ADD CONSTRAINT article_comments_pkey PRIMARY KEY (id);


--
-- Name: article_likes article_likes_article_id_user_id_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.article_likes
    ADD CONSTRAINT article_likes_article_id_user_id_key UNIQUE (article_id, user_id);


--
-- Name: article_likes article_likes_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.article_likes
    ADD CONSTRAINT article_likes_pkey PRIMARY KEY (id);


--
-- Name: article_views article_views_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.article_views
    ADD CONSTRAINT article_views_pkey PRIMARY KEY (id);


--
-- Name: articles articles_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.articles
    ADD CONSTRAINT articles_pkey PRIMARY KEY (id);


--
-- Name: articles articles_slug_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.articles
    ADD CONSTRAINT articles_slug_key UNIQUE (slug);


--
-- Name: badges badges_name_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.badges
    ADD CONSTRAINT badges_name_key UNIQUE (name);


--
-- Name: badges badges_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.badges
    ADD CONSTRAINT badges_pkey PRIMARY KEY (id);


--
-- Name: ballot_audit_log ballot_audit_log_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.ballot_audit_log
    ADD CONSTRAINT ballot_audit_log_pkey PRIMARY KEY (id);


--
-- Name: ballot_discussions ballot_discussions_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.ballot_discussions
    ADD CONSTRAINT ballot_discussions_pkey PRIMARY KEY (id);


--
-- Name: ballots ballots_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.ballots
    ADD CONSTRAINT ballots_pkey PRIMARY KEY (id);


--
-- Name: bible_notes bible_notes_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.bible_notes
    ADD CONSTRAINT bible_notes_pkey PRIMARY KEY (id);


--
-- Name: blocked_users blocked_users_blocker_id_blocked_id_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.blocked_users
    ADD CONSTRAINT blocked_users_blocker_id_blocked_id_key UNIQUE (blocker_id, blocked_id);


--
-- Name: blocked_users blocked_users_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.blocked_users
    ADD CONSTRAINT blocked_users_pkey PRIMARY KEY (id);


--
-- Name: bookings bookings_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.bookings
    ADD CONSTRAINT bookings_pkey PRIMARY KEY (id);


--
-- Name: burnout_assessments burnout_assessments_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.burnout_assessments
    ADD CONSTRAINT burnout_assessments_pkey PRIMARY KEY (id);


--
-- Name: calendar_integrations calendar_integrations_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.calendar_integrations
    ADD CONSTRAINT calendar_integrations_pkey PRIMARY KEY (id);


--
-- Name: calendar_integrations calendar_integrations_user_id_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.calendar_integrations
    ADD CONSTRAINT calendar_integrations_user_id_key UNIQUE (user_id);


--
-- Name: calls calls_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.calls
    ADD CONSTRAINT calls_pkey PRIMARY KEY (id);


--
-- Name: campaign_updates campaign_updates_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.campaign_updates
    ADD CONSTRAINT campaign_updates_pkey PRIMARY KEY (id);


--
-- Name: cart_items cart_items_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.cart_items
    ADD CONSTRAINT cart_items_pkey PRIMARY KEY (id);


--
-- Name: categories categories_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.categories
    ADD CONSTRAINT categories_pkey PRIMARY KEY (id);


--
-- Name: categories categories_slug_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.categories
    ADD CONSTRAINT categories_slug_key UNIQUE (slug);


--
-- Name: category_selections category_selections_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.category_selections
    ADD CONSTRAINT category_selections_pkey PRIMARY KEY (id);


--
-- Name: channel_subscriptions channel_subscriptions_channel_id_subscriber_id_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.channel_subscriptions
    ADD CONSTRAINT channel_subscriptions_channel_id_subscriber_id_key UNIQUE (channel_id, subscriber_id);


--
-- Name: channel_subscriptions channel_subscriptions_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.channel_subscriptions
    ADD CONSTRAINT channel_subscriptions_pkey PRIMARY KEY (id);


--
-- Name: chat_groups chat_groups_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.chat_groups
    ADD CONSTRAINT chat_groups_pkey PRIMARY KEY (id);


--
-- Name: chat_messages chat_messages_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.chat_messages
    ADD CONSTRAINT chat_messages_pkey PRIMARY KEY (id);


--
-- Name: chat_reports chat_reports_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.chat_reports
    ADD CONSTRAINT chat_reports_pkey PRIMARY KEY (id);


--
-- Name: chat_sessions chat_sessions_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.chat_sessions
    ADD CONSTRAINT chat_sessions_pkey PRIMARY KEY (id);


--
-- Name: community_posts community_posts_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.community_posts
    ADD CONSTRAINT community_posts_pkey PRIMARY KEY (id);


--
-- Name: conference_rooms conference_rooms_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.conference_rooms
    ADD CONSTRAINT conference_rooms_pkey PRIMARY KEY (id);


--
-- Name: connections connections_follower_id_following_id_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.connections
    ADD CONSTRAINT connections_follower_id_following_id_key UNIQUE (follower_id, following_id);


--
-- Name: connections connections_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.connections
    ADD CONSTRAINT connections_pkey PRIMARY KEY (id);


--
-- Name: content_preferences content_preferences_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.content_preferences
    ADD CONSTRAINT content_preferences_pkey PRIMARY KEY (id);


--
-- Name: content_series content_series_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.content_series
    ADD CONSTRAINT content_series_pkey PRIMARY KEY (id);


--
-- Name: content_series content_series_slug_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.content_series
    ADD CONSTRAINT content_series_slug_key UNIQUE (slug);


--
-- Name: crisis_events crisis_events_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.crisis_events
    ADD CONSTRAINT crisis_events_pkey PRIMARY KEY (id);


--
-- Name: devotional_progress devotional_progress_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.devotional_progress
    ADD CONSTRAINT devotional_progress_pkey PRIMARY KEY (id);


--
-- Name: devotional_topics devotional_topics_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.devotional_topics
    ADD CONSTRAINT devotional_topics_pkey PRIMARY KEY (id);


--
-- Name: devotionals devotionals_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.devotionals
    ADD CONSTRAINT devotionals_pkey PRIMARY KEY (id);


--
-- Name: direct_messages direct_messages_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.direct_messages
    ADD CONSTRAINT direct_messages_pkey PRIMARY KEY (id);


--
-- Name: documents documents_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.documents
    ADD CONSTRAINT documents_pkey PRIMARY KEY (id);


--
-- Name: donation_campaigns donation_campaigns_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.donation_campaigns
    ADD CONSTRAINT donation_campaigns_pkey PRIMARY KEY (id);


--
-- Name: donations donations_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.donations
    ADD CONSTRAINT donations_pkey PRIMARY KEY (id);


--
-- Name: drive_files drive_files_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.drive_files
    ADD CONSTRAINT drive_files_pkey PRIMARY KEY (id);


--
-- Name: email_accounts email_accounts_email_address_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.email_accounts
    ADD CONSTRAINT email_accounts_email_address_key UNIQUE (email_address);


--
-- Name: email_accounts email_accounts_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.email_accounts
    ADD CONSTRAINT email_accounts_pkey PRIMARY KEY (id);


--
-- Name: email_accounts email_accounts_user_id_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.email_accounts
    ADD CONSTRAINT email_accounts_user_id_key UNIQUE (user_id);


--
-- Name: emails emails_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.emails
    ADD CONSTRAINT emails_pkey PRIMARY KEY (id);


--
-- Name: emotional_events emotional_events_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.emotional_events
    ADD CONSTRAINT emotional_events_pkey PRIMARY KEY (id);


--
-- Name: endorsements endorsements_endorser_id_endorsed_id_skill_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.endorsements
    ADD CONSTRAINT endorsements_endorser_id_endorsed_id_skill_key UNIQUE (endorser_id, endorsed_id, skill);


--
-- Name: endorsements endorsements_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.endorsements
    ADD CONSTRAINT endorsements_pkey PRIMARY KEY (id);


--
-- Name: event_reviews event_reviews_event_id_reviewer_id_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.event_reviews
    ADD CONSTRAINT event_reviews_event_id_reviewer_id_key UNIQUE (event_id, reviewer_id);


--
-- Name: event_reviews event_reviews_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.event_reviews
    ADD CONSTRAINT event_reviews_pkey PRIMARY KEY (id);


--
-- Name: event_rsvps event_rsvps_event_id_user_id_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.event_rsvps
    ADD CONSTRAINT event_rsvps_event_id_user_id_key UNIQUE (event_id, user_id);


--
-- Name: event_rsvps event_rsvps_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.event_rsvps
    ADD CONSTRAINT event_rsvps_pkey PRIMARY KEY (id);


--
-- Name: events events_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.events
    ADD CONSTRAINT events_pkey PRIMARY KEY (id);


--
-- Name: experience_logs experience_logs_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.experience_logs
    ADD CONSTRAINT experience_logs_pkey PRIMARY KEY (id);


--
-- Name: folders folders_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.folders
    ADD CONSTRAINT folders_pkey PRIMARY KEY (id);


--
-- Name: forum_members forum_members_forum_id_user_id_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forum_members
    ADD CONSTRAINT forum_members_forum_id_user_id_key UNIQUE (forum_id, user_id);


--
-- Name: forum_members forum_members_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forum_members
    ADD CONSTRAINT forum_members_pkey PRIMARY KEY (id);


--
-- Name: forum_post_reactions forum_post_reactions_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forum_post_reactions
    ADD CONSTRAINT forum_post_reactions_pkey PRIMARY KEY (id);


--
-- Name: forum_post_reactions forum_post_reactions_post_id_user_id_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forum_post_reactions
    ADD CONSTRAINT forum_post_reactions_post_id_user_id_key UNIQUE (post_id, user_id);


--
-- Name: forum_posts forum_posts_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forum_posts
    ADD CONSTRAINT forum_posts_pkey PRIMARY KEY (id);


--
-- Name: forums forums_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forums
    ADD CONSTRAINT forums_pkey PRIMARY KEY (id);


--
-- Name: freelance_gigs freelance_gigs_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.freelance_gigs
    ADD CONSTRAINT freelance_gigs_pkey PRIMARY KEY (id);


--
-- Name: group_members group_members_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.group_members
    ADD CONSTRAINT group_members_pkey PRIMARY KEY (id);


--
-- Name: group_post_comments group_post_comments_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.group_post_comments
    ADD CONSTRAINT group_post_comments_pkey PRIMARY KEY (id);


--
-- Name: group_post_reactions group_post_reactions_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.group_post_reactions
    ADD CONSTRAINT group_post_reactions_pkey PRIMARY KEY (id);


--
-- Name: group_post_reactions group_post_reactions_post_id_user_id_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.group_post_reactions
    ADD CONSTRAINT group_post_reactions_post_id_user_id_key UNIQUE (post_id, user_id);


--
-- Name: group_posts group_posts_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.group_posts
    ADD CONSTRAINT group_posts_pkey PRIMARY KEY (id);


--
-- Name: groups groups_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.groups
    ADD CONSTRAINT groups_pkey PRIMARY KEY (id);


--
-- Name: id_verifications id_verifications_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.id_verifications
    ADD CONSTRAINT id_verifications_pkey PRIMARY KEY (id);


--
-- Name: instructor_matches instructor_matches_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.instructor_matches
    ADD CONSTRAINT instructor_matches_pkey PRIMARY KEY (id);


--
-- Name: instructors instructors_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.instructors
    ADD CONSTRAINT instructors_pkey PRIMARY KEY (id);


--
-- Name: interests interests_name_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.interests
    ADD CONSTRAINT interests_name_key UNIQUE (name);


--
-- Name: interests interests_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.interests
    ADD CONSTRAINT interests_pkey PRIMARY KEY (id);


--
-- Name: job_applications job_applications_job_id_applicant_id_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.job_applications
    ADD CONSTRAINT job_applications_job_id_applicant_id_key UNIQUE (job_id, applicant_id);


--
-- Name: job_applications job_applications_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.job_applications
    ADD CONSTRAINT job_applications_pkey PRIMARY KEY (id);


--
-- Name: job_listings job_listings_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.job_listings
    ADD CONSTRAINT job_listings_pkey PRIMARY KEY (id);


--
-- Name: listen_in_settings listen_in_settings_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.listen_in_settings
    ADD CONSTRAINT listen_in_settings_pkey PRIMARY KEY (id);


--
-- Name: listen_in_settings listen_in_settings_user_id_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.listen_in_settings
    ADD CONSTRAINT listen_in_settings_user_id_key UNIQUE (user_id);


--
-- Name: live_streams live_streams_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.live_streams
    ADD CONSTRAINT live_streams_pkey PRIMARY KEY (id);


--
-- Name: live_streams live_streams_stream_key_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.live_streams
    ADD CONSTRAINT live_streams_stream_key_key UNIQUE (stream_key);


--
-- Name: marketplace_categories marketplace_categories_name_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.marketplace_categories
    ADD CONSTRAINT marketplace_categories_name_key UNIQUE (name);


--
-- Name: marketplace_categories marketplace_categories_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.marketplace_categories
    ADD CONSTRAINT marketplace_categories_pkey PRIMARY KEY (id);


--
-- Name: marketplace_categories marketplace_categories_slug_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.marketplace_categories
    ADD CONSTRAINT marketplace_categories_slug_key UNIQUE (slug);


--
-- Name: marketplace_listings marketplace_listings_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.marketplace_listings
    ADD CONSTRAINT marketplace_listings_pkey PRIMARY KEY (id);


--
-- Name: marketplace_reviews marketplace_reviews_listing_id_reviewer_id_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.marketplace_reviews
    ADD CONSTRAINT marketplace_reviews_listing_id_reviewer_id_key UNIQUE (listing_id, reviewer_id);


--
-- Name: marketplace_reviews marketplace_reviews_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.marketplace_reviews
    ADD CONSTRAINT marketplace_reviews_pkey PRIMARY KEY (id);


--
-- Name: matching_preferences matching_preferences_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.matching_preferences
    ADD CONSTRAINT matching_preferences_pkey PRIMARY KEY (id);


--
-- Name: matching_preferences matching_preferences_user_id_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.matching_preferences
    ADD CONSTRAINT matching_preferences_user_id_key UNIQUE (user_id);


--
-- Name: media_library media_library_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.media_library
    ADD CONSTRAINT media_library_pkey PRIMARY KEY (id);


--
-- Name: message_threads message_threads_participant1_id_participant2_id_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.message_threads
    ADD CONSTRAINT message_threads_participant1_id_participant2_id_key UNIQUE (participant1_id, participant2_id);


--
-- Name: message_threads message_threads_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.message_threads
    ADD CONSTRAINT message_threads_pkey PRIMARY KEY (id);


--
-- Name: messages messages_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.messages
    ADD CONSTRAINT messages_pkey PRIMARY KEY (id);


--
-- Name: news_categories news_categories_name_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.news_categories
    ADD CONSTRAINT news_categories_name_key UNIQUE (name);


--
-- Name: news_categories news_categories_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.news_categories
    ADD CONSTRAINT news_categories_pkey PRIMARY KEY (id);


--
-- Name: news_categories news_categories_slug_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.news_categories
    ADD CONSTRAINT news_categories_slug_key UNIQUE (slug);


--
-- Name: news_celebrations news_celebrations_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.news_celebrations
    ADD CONSTRAINT news_celebrations_pkey PRIMARY KEY (id);


--
-- Name: news_celebrations news_celebrations_submission_id_user_id_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.news_celebrations
    ADD CONSTRAINT news_celebrations_submission_id_user_id_key UNIQUE (submission_id, user_id);


--
-- Name: news_comments news_comments_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.news_comments
    ADD CONSTRAINT news_comments_pkey PRIMARY KEY (id);


--
-- Name: news_submissions news_submissions_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.news_submissions
    ADD CONSTRAINT news_submissions_pkey PRIMARY KEY (id);


--
-- Name: office_members office_members_office_id_professional_id_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.office_members
    ADD CONSTRAINT office_members_office_id_professional_id_key UNIQUE (office_id, professional_id);


--
-- Name: office_members office_members_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.office_members
    ADD CONSTRAINT office_members_pkey PRIMARY KEY (id);


--
-- Name: offices offices_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.offices
    ADD CONSTRAINT offices_pkey PRIMARY KEY (id);


--
-- Name: partnership_messages partnership_messages_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.partnership_messages
    ADD CONSTRAINT partnership_messages_pkey PRIMARY KEY (id);


--
-- Name: pet_profiles pet_profiles_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.pet_profiles
    ADD CONSTRAINT pet_profiles_pkey PRIMARY KEY (id);


--
-- Name: platform_connections platform_connections_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.platform_connections
    ADD CONSTRAINT platform_connections_pkey PRIMARY KEY (id);


--
-- Name: playlist_items playlist_items_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.playlist_items
    ADD CONSTRAINT playlist_items_pkey PRIMARY KEY (id);


--
-- Name: playlist_items playlist_items_playlist_id_video_id_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.playlist_items
    ADD CONSTRAINT playlist_items_playlist_id_video_id_key UNIQUE (playlist_id, video_id);


--
-- Name: pledges pledges_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.pledges
    ADD CONSTRAINT pledges_pkey PRIMARY KEY (id);


--
-- Name: poll_options poll_options_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.poll_options
    ADD CONSTRAINT poll_options_pkey PRIMARY KEY (id);


--
-- Name: poll_votes poll_votes_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.poll_votes
    ADD CONSTRAINT poll_votes_pkey PRIMARY KEY (id);


--
-- Name: poll_votes poll_votes_poll_id_option_id_user_id_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.poll_votes
    ADD CONSTRAINT poll_votes_poll_id_option_id_user_id_key UNIQUE (poll_id, option_id, user_id);


--
-- Name: polls polls_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.polls
    ADD CONSTRAINT polls_pkey PRIMARY KEY (id);


--
-- Name: post_comments post_comments_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.post_comments
    ADD CONSTRAINT post_comments_pkey PRIMARY KEY (id);


--
-- Name: post_reactions post_reactions_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.post_reactions
    ADD CONSTRAINT post_reactions_pkey PRIMARY KEY (id);


--
-- Name: post_reactions post_reactions_post_id_user_id_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.post_reactions
    ADD CONSTRAINT post_reactions_post_id_user_id_key UNIQUE (post_id, user_id);


--
-- Name: post_shares post_shares_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.post_shares
    ADD CONSTRAINT post_shares_pkey PRIMARY KEY (id);


--
-- Name: post_shares post_shares_post_id_user_id_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.post_shares
    ADD CONSTRAINT post_shares_post_id_user_id_key UNIQUE (post_id, user_id);


--
-- Name: practice_tasks practice_tasks_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.practice_tasks
    ADD CONSTRAINT practice_tasks_pkey PRIMARY KEY (id);


--
-- Name: presentations presentations_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.presentations
    ADD CONSTRAINT presentations_pkey PRIMARY KEY (id);


--
-- Name: products products_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.products
    ADD CONSTRAINT products_pkey PRIMARY KEY (id);


--
-- Name: products products_slug_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.products
    ADD CONSTRAINT products_slug_key UNIQUE (slug);


--
-- Name: professional_profiles professional_profiles_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.professional_profiles
    ADD CONSTRAINT professional_profiles_pkey PRIMARY KEY (id);


--
-- Name: professional_profiles professional_profiles_user_id_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.professional_profiles
    ADD CONSTRAINT professional_profiles_user_id_key UNIQUE (user_id);


--
-- Name: professionals professionals_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.professionals
    ADD CONSTRAINT professionals_pkey PRIMARY KEY (id);


--
-- Name: professionals professionals_user_id_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.professionals
    ADD CONSTRAINT professionals_user_id_key UNIQUE (user_id);


--
-- Name: profiles profiles_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.profiles
    ADD CONSTRAINT profiles_pkey PRIMARY KEY (id);


--
-- Name: profiles profiles_user_id_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.profiles
    ADD CONSTRAINT profiles_user_id_key UNIQUE (user_id);


--
-- Name: resource_permissions resource_permissions_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.resource_permissions
    ADD CONSTRAINT resource_permissions_pkey PRIMARY KEY (id);


--
-- Name: saved_content saved_content_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.saved_content
    ADD CONSTRAINT saved_content_pkey PRIMARY KEY (id);


--
-- Name: saved_content saved_content_user_id_content_type_content_id_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.saved_content
    ADD CONSTRAINT saved_content_user_id_content_type_content_id_key UNIQUE (user_id, content_type, content_id);


--
-- Name: service_categories service_categories_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.service_categories
    ADD CONSTRAINT service_categories_pkey PRIMARY KEY (id);


--
-- Name: service_categories service_categories_slug_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.service_categories
    ADD CONSTRAINT service_categories_slug_key UNIQUE (slug);


--
-- Name: services services_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.services
    ADD CONSTRAINT services_pkey PRIMARY KEY (id);


--
-- Name: social_posts social_posts_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.social_posts
    ADD CONSTRAINT social_posts_pkey PRIMARY KEY (id);


--
-- Name: soulconnect_conversations soulconnect_conversations_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.soulconnect_conversations
    ADD CONSTRAINT soulconnect_conversations_pkey PRIMARY KEY (id);


--
-- Name: soulconnect_endorsements soulconnect_endorsements_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.soulconnect_endorsements
    ADD CONSTRAINT soulconnect_endorsements_pkey PRIMARY KEY (id);


--
-- Name: soulconnect_matches soulconnect_matches_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.soulconnect_matches
    ADD CONSTRAINT soulconnect_matches_pkey PRIMARY KEY (id);


--
-- Name: soulconnect_matches soulconnect_matches_user_id_matched_user_id_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.soulconnect_matches
    ADD CONSTRAINT soulconnect_matches_user_id_matched_user_id_key UNIQUE (user_id, matched_user_id);


--
-- Name: soulconnect_messages soulconnect_messages_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.soulconnect_messages
    ADD CONSTRAINT soulconnect_messages_pkey PRIMARY KEY (id);


--
-- Name: soulconnect_prayer_requests soulconnect_prayer_requests_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.soulconnect_prayer_requests
    ADD CONSTRAINT soulconnect_prayer_requests_pkey PRIMARY KEY (id);


--
-- Name: soulconnect_profiles soulconnect_profiles_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.soulconnect_profiles
    ADD CONSTRAINT soulconnect_profiles_pkey PRIMARY KEY (id);


--
-- Name: soulconnect_profiles soulconnect_profiles_user_id_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.soulconnect_profiles
    ADD CONSTRAINT soulconnect_profiles_user_id_key UNIQUE (user_id);


--
-- Name: spreadsheets spreadsheets_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.spreadsheets
    ADD CONSTRAINT spreadsheets_pkey PRIMARY KEY (id);


--
-- Name: stream_chats stream_chats_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.stream_chats
    ADD CONSTRAINT stream_chats_pkey PRIMARY KEY (id);


--
-- Name: user_badges user_badges_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.user_badges
    ADD CONSTRAINT user_badges_pkey PRIMARY KEY (id);


--
-- Name: user_badges user_badges_user_id_badge_id_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.user_badges
    ADD CONSTRAINT user_badges_user_id_badge_id_key UNIQUE (user_id, badge_id);


--
-- Name: user_habits_goals user_habits_goals_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.user_habits_goals
    ADD CONSTRAINT user_habits_goals_pkey PRIMARY KEY (id);


--
-- Name: user_interests user_interests_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.user_interests
    ADD CONSTRAINT user_interests_pkey PRIMARY KEY (id);


--
-- Name: user_interests user_interests_user_id_interest_id_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.user_interests
    ADD CONSTRAINT user_interests_user_id_interest_id_key UNIQUE (user_id, interest_id);


--
-- Name: user_levels user_levels_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.user_levels
    ADD CONSTRAINT user_levels_pkey PRIMARY KEY (id);


--
-- Name: user_levels user_levels_user_id_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.user_levels
    ADD CONSTRAINT user_levels_user_id_key UNIQUE (user_id);


--
-- Name: user_practice_completions user_practice_completions_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.user_practice_completions
    ADD CONSTRAINT user_practice_completions_pkey PRIMARY KEY (id);


--
-- Name: user_relationships user_relationships_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.user_relationships
    ADD CONSTRAINT user_relationships_pkey PRIMARY KEY (id);


--
-- Name: user_relationships user_relationships_user_id_connection_id_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.user_relationships
    ADD CONSTRAINT user_relationships_user_id_connection_id_key UNIQUE (user_id, connection_id);


--
-- Name: user_roles user_roles_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.user_roles
    ADD CONSTRAINT user_roles_pkey PRIMARY KEY (id);


--
-- Name: user_roles user_roles_user_id_role_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.user_roles
    ADD CONSTRAINT user_roles_user_id_role_key UNIQUE (user_id, role);


--
-- Name: user_states user_states_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.user_states
    ADD CONSTRAINT user_states_pkey PRIMARY KEY (id);


--
-- Name: user_states user_states_user_id_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.user_states
    ADD CONSTRAINT user_states_user_id_key UNIQUE (user_id);


--
-- Name: video_analytics video_analytics_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.video_analytics
    ADD CONSTRAINT video_analytics_pkey PRIMARY KEY (id);


--
-- Name: video_analytics video_analytics_video_id_date_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.video_analytics
    ADD CONSTRAINT video_analytics_video_id_date_key UNIQUE (video_id, date);


--
-- Name: video_channels video_channels_handle_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.video_channels
    ADD CONSTRAINT video_channels_handle_key UNIQUE (handle);


--
-- Name: video_channels video_channels_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.video_channels
    ADD CONSTRAINT video_channels_pkey PRIMARY KEY (id);


--
-- Name: video_channels video_channels_user_id_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.video_channels
    ADD CONSTRAINT video_channels_user_id_key UNIQUE (user_id);


--
-- Name: video_comments video_comments_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.video_comments
    ADD CONSTRAINT video_comments_pkey PRIMARY KEY (id);


--
-- Name: video_likes video_likes_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.video_likes
    ADD CONSTRAINT video_likes_pkey PRIMARY KEY (id);


--
-- Name: video_likes video_likes_video_id_user_id_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.video_likes
    ADD CONSTRAINT video_likes_video_id_user_id_key UNIQUE (video_id, user_id);


--
-- Name: video_playlists video_playlists_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.video_playlists
    ADD CONSTRAINT video_playlists_pkey PRIMARY KEY (id);


--
-- Name: video_views video_views_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.video_views
    ADD CONSTRAINT video_views_pkey PRIMARY KEY (id);


--
-- Name: videos videos_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.videos
    ADD CONSTRAINT videos_pkey PRIMARY KEY (id);


--
-- Name: voter_rolls voter_rolls_ballot_id_user_id_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.voter_rolls
    ADD CONSTRAINT voter_rolls_ballot_id_user_id_key UNIQUE (ballot_id, user_id);


--
-- Name: voter_rolls voter_rolls_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.voter_rolls
    ADD CONSTRAINT voter_rolls_pkey PRIMARY KEY (id);


--
-- Name: votes votes_ballot_id_user_id_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.votes
    ADD CONSTRAINT votes_ballot_id_user_id_key UNIQUE (ballot_id, user_id);


--
-- Name: votes votes_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.votes
    ADD CONSTRAINT votes_pkey PRIMARY KEY (id);


--
-- Name: work_contracts work_contracts_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.work_contracts
    ADD CONSTRAINT work_contracts_pkey PRIMARY KEY (id);


--
-- Name: work_life_balance_selections work_life_balance_selections_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.work_life_balance_selections
    ADD CONSTRAINT work_life_balance_selections_pkey PRIMARY KEY (id);


--
-- Name: work_reviews work_reviews_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.work_reviews
    ADD CONSTRAINT work_reviews_pkey PRIMARY KEY (id);


--
-- Name: idx_ad_campaigns_advertiser; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_ad_campaigns_advertiser ON public.ad_campaigns USING btree (advertiser_id);


--
-- Name: idx_ad_campaigns_dates; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_ad_campaigns_dates ON public.ad_campaigns USING btree (start_date, end_date);


--
-- Name: idx_ad_campaigns_status; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_ad_campaigns_status ON public.ad_campaigns USING btree (status);


--
-- Name: idx_ad_clicks_banner; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_ad_clicks_banner ON public.ad_clicks USING btree (banner_id);


--
-- Name: idx_ad_clicks_clicked_at; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_ad_clicks_clicked_at ON public.ad_clicks USING btree (clicked_at);


--
-- Name: idx_ad_impressions_banner; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_ad_impressions_banner ON public.ad_impressions USING btree (banner_id);


--
-- Name: idx_ad_impressions_created_at; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_ad_impressions_created_at ON public.ad_impressions USING btree (created_at);


--
-- Name: idx_ad_impressions_placement; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_ad_impressions_placement ON public.ad_impressions USING btree (placement);


--
-- Name: idx_ad_views_banner; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_ad_views_banner ON public.ad_views USING btree (banner_id);


--
-- Name: idx_ad_views_viewed_at; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_ad_views_viewed_at ON public.ad_views USING btree (viewed_at);


--
-- Name: idx_advertisers_user; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_advertisers_user ON public.advertisers USING btree (user_id);


--
-- Name: idx_ai_nudges_expires_at; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_ai_nudges_expires_at ON public.ai_nudges USING btree (expires_at);


--
-- Name: idx_ai_nudges_status; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_ai_nudges_status ON public.ai_nudges USING btree (status);


--
-- Name: idx_ai_nudges_user_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_ai_nudges_user_id ON public.ai_nudges USING btree (user_id);


--
-- Name: idx_burnout_assessments_risk_level; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_burnout_assessments_risk_level ON public.burnout_assessments USING btree (risk_level);


--
-- Name: idx_burnout_assessments_user_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_burnout_assessments_user_id ON public.burnout_assessments USING btree (user_id);


--
-- Name: idx_campaign_updates_campaign_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_campaign_updates_campaign_id ON public.campaign_updates USING btree (campaign_id);


--
-- Name: idx_connections_follower; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_connections_follower ON public.connections USING btree (follower_id);


--
-- Name: idx_connections_following; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_connections_following ON public.connections USING btree (following_id);


--
-- Name: idx_connections_status; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_connections_status ON public.connections USING btree (status);


--
-- Name: idx_crisis_events_moderator_notified; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_crisis_events_moderator_notified ON public.crisis_events USING btree (moderator_notified);


--
-- Name: idx_devotionals_state; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_devotionals_state ON public.devotionals USING btree (state);


--
-- Name: idx_devotionals_topic; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_devotionals_topic ON public.devotionals USING btree (topic);


--
-- Name: idx_devotionals_type; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_devotionals_type ON public.devotionals USING btree (type);


--
-- Name: idx_donation_campaigns_status; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_donation_campaigns_status ON public.donation_campaigns USING btree (status);


--
-- Name: idx_donation_campaigns_user_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_donation_campaigns_user_id ON public.donation_campaigns USING btree (user_id);


--
-- Name: idx_donations_campaign_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_donations_campaign_id ON public.donations USING btree (campaign_id);


--
-- Name: idx_donations_donor_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_donations_donor_id ON public.donations USING btree (donor_id);


--
-- Name: idx_emotional_events_intervention; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_emotional_events_intervention ON public.emotional_events USING btree (requires_intervention, intervention_sent);


--
-- Name: idx_emotional_events_severity; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_emotional_events_severity ON public.emotional_events USING btree (severity);


--
-- Name: idx_emotional_events_user_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_emotional_events_user_id ON public.emotional_events USING btree (user_id);


--
-- Name: idx_group_members_group; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_group_members_group ON public.group_members USING btree (group_id);


--
-- Name: idx_group_members_joined; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_group_members_joined ON public.group_members USING btree (joined_at DESC);


--
-- Name: idx_group_members_role; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_group_members_role ON public.group_members USING btree (role);


--
-- Name: idx_group_members_user; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_group_members_user ON public.group_members USING btree (user_id);


--
-- Name: idx_group_post_comments_parent; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_group_post_comments_parent ON public.group_post_comments USING btree (parent_comment_id);


--
-- Name: idx_group_post_comments_post; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_group_post_comments_post ON public.group_post_comments USING btree (post_id);


--
-- Name: idx_group_post_comments_user; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_group_post_comments_user ON public.group_post_comments USING btree (user_id);


--
-- Name: idx_group_post_reactions_post; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_group_post_reactions_post ON public.group_post_reactions USING btree (post_id);


--
-- Name: idx_group_post_reactions_user; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_group_post_reactions_user ON public.group_post_reactions USING btree (user_id);


--
-- Name: idx_group_posts_created; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_group_posts_created ON public.group_posts USING btree (created_at DESC);


--
-- Name: idx_group_posts_group; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_group_posts_group ON public.group_posts USING btree (group_id);


--
-- Name: idx_group_posts_pinned; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_group_posts_pinned ON public.group_posts USING btree (is_pinned, created_at DESC);


--
-- Name: idx_group_posts_user; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_group_posts_user ON public.group_posts USING btree (user_id);


--
-- Name: idx_groups_created; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_groups_created ON public.groups USING btree (created_at DESC);


--
-- Name: idx_groups_creator; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_groups_creator ON public.groups USING btree (creator_id);


--
-- Name: idx_groups_name; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_groups_name ON public.groups USING btree (name);


--
-- Name: idx_groups_visibility; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_groups_visibility ON public.groups USING btree (visibility);


--
-- Name: idx_post_comments_parent; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_post_comments_parent ON public.post_comments USING btree (parent_comment_id);


--
-- Name: idx_post_comments_post; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_post_comments_post ON public.post_comments USING btree (post_id);


--
-- Name: idx_post_comments_user; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_post_comments_user ON public.post_comments USING btree (user_id);


--
-- Name: idx_post_reactions_post; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_post_reactions_post ON public.post_reactions USING btree (post_id);


--
-- Name: idx_post_reactions_user; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_post_reactions_user ON public.post_reactions USING btree (user_id);


--
-- Name: idx_post_shares_post; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_post_shares_post ON public.post_shares USING btree (post_id);


--
-- Name: idx_post_shares_user; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_post_shares_user ON public.post_shares USING btree (user_id);


--
-- Name: idx_profiles_journey_progress; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_profiles_journey_progress ON public.profiles USING btree (user_id, journey_progress);


--
-- Name: idx_profiles_streak; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_profiles_streak ON public.profiles USING btree (user_id, streak_count);


--
-- Name: idx_social_posts_created; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_social_posts_created ON public.social_posts USING btree (created_at DESC);


--
-- Name: idx_social_posts_user; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_social_posts_user ON public.social_posts USING btree (user_id);


--
-- Name: idx_social_posts_visibility; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_social_posts_visibility ON public.social_posts USING btree (visibility);


--
-- Name: idx_user_habits_goals_is_active; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_user_habits_goals_is_active ON public.user_habits_goals USING btree (is_active);


--
-- Name: idx_user_habits_goals_user_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_user_habits_goals_user_id ON public.user_habits_goals USING btree (user_id);


--
-- Name: idx_user_relationships_connection_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_user_relationships_connection_id ON public.user_relationships USING btree (connection_id);


--
-- Name: idx_user_relationships_last_interaction; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_user_relationships_last_interaction ON public.user_relationships USING btree (last_interaction);


--
-- Name: idx_user_relationships_user_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_user_relationships_user_id ON public.user_relationships USING btree (user_id);


--
-- Name: votes after_vote_cast; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER after_vote_cast AFTER INSERT ON public.votes FOR EACH ROW EXECUTE FUNCTION public.mark_voter_voted();


--
-- Name: groups auto_add_creator_as_owner_trigger; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER auto_add_creator_as_owner_trigger AFTER INSERT ON public.groups FOR EACH ROW EXECUTE FUNCTION public.auto_add_group_creator_as_owner();


--
-- Name: forums auto_add_forum_creator_as_owner_trigger; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER auto_add_forum_creator_as_owner_trigger AFTER INSERT ON public.forums FOR EACH ROW EXECUTE FUNCTION public.auto_add_forum_creator_as_owner();


--
-- Name: connections connections_profile_count_trigger; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER connections_profile_count_trigger AFTER INSERT OR DELETE OR UPDATE ON public.connections FOR EACH ROW EXECUTE FUNCTION public.update_profile_counts();


--
-- Name: group_members group_members_count_trigger; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER group_members_count_trigger AFTER INSERT OR DELETE ON public.group_members FOR EACH ROW EXECUTE FUNCTION public.update_group_member_count();


--
-- Name: group_post_comments group_post_comments_count_trigger; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER group_post_comments_count_trigger AFTER INSERT OR DELETE ON public.group_post_comments FOR EACH ROW EXECUTE FUNCTION public.update_group_post_comment_count();


--
-- Name: group_post_reactions group_post_reactions_count_trigger; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER group_post_reactions_count_trigger AFTER INSERT OR DELETE ON public.group_post_reactions FOR EACH ROW EXECUTE FUNCTION public.update_group_post_like_count();


--
-- Name: group_posts group_posts_count_trigger; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER group_posts_count_trigger AFTER INSERT OR DELETE ON public.group_posts FOR EACH ROW EXECUTE FUNCTION public.update_group_post_count();


--
-- Name: channel_subscriptions on_subscription_change; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER on_subscription_change AFTER INSERT OR DELETE ON public.channel_subscriptions FOR EACH ROW EXECUTE FUNCTION public.update_subscriber_count();


--
-- Name: video_likes on_video_like_change; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER on_video_like_change AFTER INSERT OR DELETE ON public.video_likes FOR EACH ROW EXECUTE FUNCTION public.update_video_like_count();


--
-- Name: video_views on_video_view_created; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER on_video_view_created AFTER INSERT ON public.video_views FOR EACH ROW EXECUTE FUNCTION public.increment_video_views();


--
-- Name: post_comments post_comments_count_trigger; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER post_comments_count_trigger AFTER INSERT OR DELETE ON public.post_comments FOR EACH ROW EXECUTE FUNCTION public.update_post_comment_count();


--
-- Name: post_reactions post_reactions_count_trigger; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER post_reactions_count_trigger AFTER INSERT OR DELETE ON public.post_reactions FOR EACH ROW EXECUTE FUNCTION public.update_post_like_count();


--
-- Name: post_shares post_shares_count_trigger; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER post_shares_count_trigger AFTER INSERT OR DELETE ON public.post_shares FOR EACH ROW EXECUTE FUNCTION public.update_post_share_count();


--
-- Name: social_posts social_posts_profile_count_trigger; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER social_posts_profile_count_trigger AFTER INSERT OR DELETE ON public.social_posts FOR EACH ROW EXECUTE FUNCTION public.update_profile_counts();


--
-- Name: ad_campaigns update_ad_campaigns_updated_at; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER update_ad_campaigns_updated_at BEFORE UPDATE ON public.ad_campaigns FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();


--
-- Name: advertisers update_advertisers_updated_at; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER update_advertisers_updated_at BEFORE UPDATE ON public.advertisers FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();


--
-- Name: ai_conversations update_ai_conversations_updated_at; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER update_ai_conversations_updated_at BEFORE UPDATE ON public.ai_conversations FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();


--
-- Name: article_comments update_article_comment_count_trigger; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER update_article_comment_count_trigger AFTER INSERT OR DELETE ON public.article_comments FOR EACH ROW EXECUTE FUNCTION public.update_article_comment_count();


--
-- Name: article_likes update_article_like_count_trigger; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER update_article_like_count_trigger AFTER INSERT OR DELETE ON public.article_likes FOR EACH ROW EXECUTE FUNCTION public.update_article_like_count();


--
-- Name: ballot_discussions update_ballot_discussions_updated_at; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER update_ballot_discussions_updated_at BEFORE UPDATE ON public.ballot_discussions FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();


--
-- Name: ballots update_ballots_updated_at; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER update_ballots_updated_at BEFORE UPDATE ON public.ballots FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();


--
-- Name: bible_notes update_bible_notes_updated_at; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER update_bible_notes_updated_at BEFORE UPDATE ON public.bible_notes FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();


--
-- Name: calendar_integrations update_calendar_integrations_updated_at; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER update_calendar_integrations_updated_at BEFORE UPDATE ON public.calendar_integrations FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();


--
-- Name: cart_items update_cart_items_updated_at; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER update_cart_items_updated_at BEFORE UPDATE ON public.cart_items FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();


--
-- Name: chat_groups update_chat_groups_updated_at; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER update_chat_groups_updated_at BEFORE UPDATE ON public.chat_groups FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();


--
-- Name: content_preferences update_content_preferences_updated_at; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER update_content_preferences_updated_at BEFORE UPDATE ON public.content_preferences FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();


--
-- Name: documents update_documents_updated_at; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER update_documents_updated_at BEFORE UPDATE ON public.documents FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();


--
-- Name: donation_campaigns update_donation_campaigns_updated_at; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER update_donation_campaigns_updated_at BEFORE UPDATE ON public.donation_campaigns FOR EACH ROW EXECUTE FUNCTION public.update_campaign_updated_at();


--
-- Name: drive_files update_drive_files_updated_at; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER update_drive_files_updated_at BEFORE UPDATE ON public.drive_files FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();


--
-- Name: event_rsvps update_event_rsvps_updated_at; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER update_event_rsvps_updated_at BEFORE UPDATE ON public.event_rsvps FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();


--
-- Name: events update_events_updated_at; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER update_events_updated_at BEFORE UPDATE ON public.events FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();


--
-- Name: folders update_folders_updated_at; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER update_folders_updated_at BEFORE UPDATE ON public.folders FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();


--
-- Name: forum_members update_forum_member_count_trigger; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER update_forum_member_count_trigger AFTER INSERT OR DELETE ON public.forum_members FOR EACH ROW EXECUTE FUNCTION public.update_forum_member_count();


--
-- Name: forum_posts update_forum_post_count_trigger; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER update_forum_post_count_trigger AFTER INSERT OR DELETE ON public.forum_posts FOR EACH ROW EXECUTE FUNCTION public.update_forum_post_count();


--
-- Name: forum_post_reactions update_forum_post_like_count_trigger; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER update_forum_post_like_count_trigger AFTER INSERT OR DELETE ON public.forum_post_reactions FOR EACH ROW EXECUTE FUNCTION public.update_forum_post_like_count();


--
-- Name: instructors update_instructors_updated_at; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER update_instructors_updated_at BEFORE UPDATE ON public.instructors FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();


--
-- Name: listen_in_settings update_listen_in_settings_updated_at; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER update_listen_in_settings_updated_at BEFORE UPDATE ON public.listen_in_settings FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();


--
-- Name: matching_preferences update_matching_preferences_updated_at; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER update_matching_preferences_updated_at BEFORE UPDATE ON public.matching_preferences FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();


--
-- Name: messages update_messages_updated_at; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER update_messages_updated_at BEFORE UPDATE ON public.messages FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();


--
-- Name: news_comments update_news_comments_updated_at; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER update_news_comments_updated_at BEFORE UPDATE ON public.news_comments FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();


--
-- Name: news_submissions update_news_submissions_updated_at; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER update_news_submissions_updated_at BEFORE UPDATE ON public.news_submissions FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();


--
-- Name: offices update_offices_updated_at; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER update_offices_updated_at BEFORE UPDATE ON public.offices FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();


--
-- Name: pet_profiles update_pet_profiles_updated_at; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER update_pet_profiles_updated_at BEFORE UPDATE ON public.pet_profiles FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();


--
-- Name: poll_votes update_poll_vote_count_trigger; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER update_poll_vote_count_trigger AFTER INSERT OR DELETE ON public.poll_votes FOR EACH ROW EXECUTE FUNCTION public.update_poll_vote_count();


--
-- Name: presentations update_presentations_updated_at; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER update_presentations_updated_at BEFORE UPDATE ON public.presentations FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();


--
-- Name: products update_products_updated_at; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER update_products_updated_at BEFORE UPDATE ON public.products FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();


--
-- Name: professionals update_professionals_updated_at; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER update_professionals_updated_at BEFORE UPDATE ON public.professionals FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();


--
-- Name: profiles update_profiles_updated_at; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();


--
-- Name: articles update_series_article_count_trigger; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER update_series_article_count_trigger AFTER INSERT OR DELETE OR UPDATE ON public.articles FOR EACH ROW EXECUTE FUNCTION public.update_series_article_count();


--
-- Name: services update_services_updated_at; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER update_services_updated_at BEFORE UPDATE ON public.services FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();


--
-- Name: soulconnect_matches update_soulconnect_matches_updated_at; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER update_soulconnect_matches_updated_at BEFORE UPDATE ON public.soulconnect_matches FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();


--
-- Name: soulconnect_profiles update_soulconnect_profiles_updated_at; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER update_soulconnect_profiles_updated_at BEFORE UPDATE ON public.soulconnect_profiles FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();


--
-- Name: spreadsheets update_spreadsheets_updated_at; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER update_spreadsheets_updated_at BEFORE UPDATE ON public.spreadsheets FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();


--
-- Name: user_habits_goals update_user_habits_goals_updated_at; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER update_user_habits_goals_updated_at BEFORE UPDATE ON public.user_habits_goals FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();


--
-- Name: user_relationships update_user_relationships_updated_at; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER update_user_relationships_updated_at BEFORE UPDATE ON public.user_relationships FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();


--
-- Name: user_states update_user_states_updated_at; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER update_user_states_updated_at BEFORE UPDATE ON public.user_states FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();


--
-- Name: accountability_partnerships accountability_partnerships_topic_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.accountability_partnerships
    ADD CONSTRAINT accountability_partnerships_topic_id_fkey FOREIGN KEY (topic_id) REFERENCES public.devotional_topics(id) ON DELETE SET NULL;


--
-- Name: ad_campaigns ad_campaigns_advertiser_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.ad_campaigns
    ADD CONSTRAINT ad_campaigns_advertiser_id_fkey FOREIGN KEY (advertiser_id) REFERENCES public.advertisers(id) ON DELETE CASCADE;


--
-- Name: ad_campaigns ad_campaigns_reviewed_by_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.ad_campaigns
    ADD CONSTRAINT ad_campaigns_reviewed_by_fkey FOREIGN KEY (reviewed_by) REFERENCES auth.users(id);


--
-- Name: ad_clicks ad_clicks_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.ad_clicks
    ADD CONSTRAINT ad_clicks_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE SET NULL;


--
-- Name: ad_creative_assets ad_creative_assets_campaign_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.ad_creative_assets
    ADD CONSTRAINT ad_creative_assets_campaign_id_fkey FOREIGN KEY (campaign_id) REFERENCES public.ad_campaigns(id) ON DELETE CASCADE;


--
-- Name: ad_views ad_views_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.ad_views
    ADD CONSTRAINT ad_views_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE SET NULL;


--
-- Name: advertisers advertisers_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.advertisers
    ADD CONSTRAINT advertisers_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: ai_check_ins ai_check_ins_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.ai_check_ins
    ADD CONSTRAINT ai_check_ins_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: ai_conversations ai_conversations_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.ai_conversations
    ADD CONSTRAINT ai_conversations_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: ai_nudges ai_nudges_target_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.ai_nudges
    ADD CONSTRAINT ai_nudges_target_user_id_fkey FOREIGN KEY (target_user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: ai_nudges ai_nudges_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.ai_nudges
    ADD CONSTRAINT ai_nudges_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: article_comments article_comments_article_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.article_comments
    ADD CONSTRAINT article_comments_article_id_fkey FOREIGN KEY (article_id) REFERENCES public.articles(id) ON DELETE CASCADE;


--
-- Name: article_comments article_comments_parent_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.article_comments
    ADD CONSTRAINT article_comments_parent_id_fkey FOREIGN KEY (parent_id) REFERENCES public.article_comments(id) ON DELETE CASCADE;


--
-- Name: article_comments article_comments_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.article_comments
    ADD CONSTRAINT article_comments_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: article_likes article_likes_article_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.article_likes
    ADD CONSTRAINT article_likes_article_id_fkey FOREIGN KEY (article_id) REFERENCES public.articles(id) ON DELETE CASCADE;


--
-- Name: article_likes article_likes_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.article_likes
    ADD CONSTRAINT article_likes_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: article_views article_views_article_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.article_views
    ADD CONSTRAINT article_views_article_id_fkey FOREIGN KEY (article_id) REFERENCES public.articles(id) ON DELETE CASCADE;


--
-- Name: article_views article_views_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.article_views
    ADD CONSTRAINT article_views_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE SET NULL;


--
-- Name: articles articles_series_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.articles
    ADD CONSTRAINT articles_series_id_fkey FOREIGN KEY (series_id) REFERENCES public.content_series(id) ON DELETE SET NULL;


--
-- Name: articles articles_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.articles
    ADD CONSTRAINT articles_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: ballot_audit_log ballot_audit_log_ballot_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.ballot_audit_log
    ADD CONSTRAINT ballot_audit_log_ballot_id_fkey FOREIGN KEY (ballot_id) REFERENCES public.ballots(id) ON DELETE CASCADE;


--
-- Name: ballot_audit_log ballot_audit_log_performed_by_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.ballot_audit_log
    ADD CONSTRAINT ballot_audit_log_performed_by_fkey FOREIGN KEY (performed_by) REFERENCES auth.users(id);


--
-- Name: ballot_discussions ballot_discussions_ballot_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.ballot_discussions
    ADD CONSTRAINT ballot_discussions_ballot_id_fkey FOREIGN KEY (ballot_id) REFERENCES public.ballots(id) ON DELETE CASCADE;


--
-- Name: ballot_discussions ballot_discussions_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.ballot_discussions
    ADD CONSTRAINT ballot_discussions_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: ballots ballots_creator_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.ballots
    ADD CONSTRAINT ballots_creator_id_fkey FOREIGN KEY (creator_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: ballots ballots_group_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.ballots
    ADD CONSTRAINT ballots_group_id_fkey FOREIGN KEY (group_id) REFERENCES public.chat_groups(id) ON DELETE CASCADE;


--
-- Name: blocked_users blocked_users_blocked_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.blocked_users
    ADD CONSTRAINT blocked_users_blocked_id_fkey FOREIGN KEY (blocked_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: blocked_users blocked_users_blocker_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.blocked_users
    ADD CONSTRAINT blocked_users_blocker_id_fkey FOREIGN KEY (blocker_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: bookings bookings_instructor_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.bookings
    ADD CONSTRAINT bookings_instructor_id_fkey FOREIGN KEY (instructor_id) REFERENCES public.instructors(id) ON DELETE CASCADE;


--
-- Name: bookings bookings_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.bookings
    ADD CONSTRAINT bookings_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: burnout_assessments burnout_assessments_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.burnout_assessments
    ADD CONSTRAINT burnout_assessments_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: calendar_integrations calendar_integrations_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.calendar_integrations
    ADD CONSTRAINT calendar_integrations_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: campaign_updates campaign_updates_campaign_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.campaign_updates
    ADD CONSTRAINT campaign_updates_campaign_id_fkey FOREIGN KEY (campaign_id) REFERENCES public.donation_campaigns(id) ON DELETE CASCADE;


--
-- Name: cart_items cart_items_product_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.cart_items
    ADD CONSTRAINT cart_items_product_id_fkey FOREIGN KEY (product_id) REFERENCES public.products(id) ON DELETE CASCADE;


--
-- Name: category_selections category_selections_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.category_selections
    ADD CONSTRAINT category_selections_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.profiles(user_id) ON DELETE CASCADE;


--
-- Name: channel_subscriptions channel_subscriptions_channel_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.channel_subscriptions
    ADD CONSTRAINT channel_subscriptions_channel_id_fkey FOREIGN KEY (channel_id) REFERENCES public.video_channels(id) ON DELETE CASCADE;


--
-- Name: channel_subscriptions channel_subscriptions_subscriber_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.channel_subscriptions
    ADD CONSTRAINT channel_subscriptions_subscriber_id_fkey FOREIGN KEY (subscriber_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: chat_messages chat_messages_sender_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.chat_messages
    ADD CONSTRAINT chat_messages_sender_id_fkey FOREIGN KEY (sender_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: chat_messages chat_messages_session_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.chat_messages
    ADD CONSTRAINT chat_messages_session_id_fkey FOREIGN KEY (session_id) REFERENCES public.chat_sessions(id) ON DELETE CASCADE;


--
-- Name: chat_reports chat_reports_reported_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.chat_reports
    ADD CONSTRAINT chat_reports_reported_id_fkey FOREIGN KEY (reported_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: chat_reports chat_reports_reporter_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.chat_reports
    ADD CONSTRAINT chat_reports_reporter_id_fkey FOREIGN KEY (reporter_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: chat_reports chat_reports_reviewed_by_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.chat_reports
    ADD CONSTRAINT chat_reports_reviewed_by_fkey FOREIGN KEY (reviewed_by) REFERENCES auth.users(id);


--
-- Name: chat_reports chat_reports_session_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.chat_reports
    ADD CONSTRAINT chat_reports_session_id_fkey FOREIGN KEY (session_id) REFERENCES public.chat_sessions(id) ON DELETE SET NULL;


--
-- Name: chat_sessions chat_sessions_user1_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.chat_sessions
    ADD CONSTRAINT chat_sessions_user1_id_fkey FOREIGN KEY (user1_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: chat_sessions chat_sessions_user2_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.chat_sessions
    ADD CONSTRAINT chat_sessions_user2_id_fkey FOREIGN KEY (user2_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: community_posts community_posts_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.community_posts
    ADD CONSTRAINT community_posts_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.profiles(user_id) ON DELETE CASCADE;


--
-- Name: connections connections_follower_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.connections
    ADD CONSTRAINT connections_follower_id_fkey FOREIGN KEY (follower_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: connections connections_following_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.connections
    ADD CONSTRAINT connections_following_id_fkey FOREIGN KEY (following_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: content_preferences content_preferences_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.content_preferences
    ADD CONSTRAINT content_preferences_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: content_series content_series_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.content_series
    ADD CONSTRAINT content_series_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: crisis_events crisis_events_emotional_event_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.crisis_events
    ADD CONSTRAINT crisis_events_emotional_event_id_fkey FOREIGN KEY (emotional_event_id) REFERENCES public.emotional_events(id);


--
-- Name: crisis_events crisis_events_moderator_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.crisis_events
    ADD CONSTRAINT crisis_events_moderator_id_fkey FOREIGN KEY (moderator_id) REFERENCES auth.users(id);


--
-- Name: crisis_events crisis_events_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.crisis_events
    ADD CONSTRAINT crisis_events_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: devotional_progress devotional_progress_devotional_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.devotional_progress
    ADD CONSTRAINT devotional_progress_devotional_id_fkey FOREIGN KEY (devotional_id) REFERENCES public.devotionals(id) ON DELETE CASCADE;


--
-- Name: direct_messages direct_messages_recipient_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.direct_messages
    ADD CONSTRAINT direct_messages_recipient_id_fkey FOREIGN KEY (recipient_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: direct_messages direct_messages_sender_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.direct_messages
    ADD CONSTRAINT direct_messages_sender_id_fkey FOREIGN KEY (sender_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: documents documents_folder_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.documents
    ADD CONSTRAINT documents_folder_id_fkey FOREIGN KEY (folder_id) REFERENCES public.folders(id) ON DELETE SET NULL;


--
-- Name: donations donations_campaign_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.donations
    ADD CONSTRAINT donations_campaign_id_fkey FOREIGN KEY (campaign_id) REFERENCES public.donation_campaigns(id) ON DELETE CASCADE;


--
-- Name: drive_files drive_files_folder_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.drive_files
    ADD CONSTRAINT drive_files_folder_id_fkey FOREIGN KEY (folder_id) REFERENCES public.folders(id) ON DELETE SET NULL;


--
-- Name: emails emails_account_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.emails
    ADD CONSTRAINT emails_account_id_fkey FOREIGN KEY (account_id) REFERENCES public.email_accounts(id) ON DELETE CASCADE;


--
-- Name: emotional_events emotional_events_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.emotional_events
    ADD CONSTRAINT emotional_events_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: endorsements endorsements_endorsed_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.endorsements
    ADD CONSTRAINT endorsements_endorsed_id_fkey FOREIGN KEY (endorsed_id) REFERENCES auth.users(id);


--
-- Name: endorsements endorsements_endorser_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.endorsements
    ADD CONSTRAINT endorsements_endorser_id_fkey FOREIGN KEY (endorser_id) REFERENCES auth.users(id);


--
-- Name: event_reviews event_reviews_event_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.event_reviews
    ADD CONSTRAINT event_reviews_event_id_fkey FOREIGN KEY (event_id) REFERENCES public.events(id) ON DELETE CASCADE;


--
-- Name: event_reviews event_reviews_reviewer_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.event_reviews
    ADD CONSTRAINT event_reviews_reviewer_id_fkey FOREIGN KEY (reviewer_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: event_rsvps event_rsvps_event_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.event_rsvps
    ADD CONSTRAINT event_rsvps_event_id_fkey FOREIGN KEY (event_id) REFERENCES public.events(id) ON DELETE CASCADE;


--
-- Name: event_rsvps event_rsvps_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.event_rsvps
    ADD CONSTRAINT event_rsvps_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: events events_category_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.events
    ADD CONSTRAINT events_category_id_fkey FOREIGN KEY (category_id) REFERENCES public.activity_categories(id);


--
-- Name: events events_creator_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.events
    ADD CONSTRAINT events_creator_id_fkey FOREIGN KEY (creator_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: experience_logs experience_logs_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.experience_logs
    ADD CONSTRAINT experience_logs_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: folders folders_parent_folder_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.folders
    ADD CONSTRAINT folders_parent_folder_id_fkey FOREIGN KEY (parent_folder_id) REFERENCES public.folders(id) ON DELETE CASCADE;


--
-- Name: forum_members forum_members_forum_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forum_members
    ADD CONSTRAINT forum_members_forum_id_fkey FOREIGN KEY (forum_id) REFERENCES public.forums(id) ON DELETE CASCADE;


--
-- Name: forum_members forum_members_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forum_members
    ADD CONSTRAINT forum_members_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: forum_post_reactions forum_post_reactions_post_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forum_post_reactions
    ADD CONSTRAINT forum_post_reactions_post_id_fkey FOREIGN KEY (post_id) REFERENCES public.forum_posts(id) ON DELETE CASCADE;


--
-- Name: forum_post_reactions forum_post_reactions_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forum_post_reactions
    ADD CONSTRAINT forum_post_reactions_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: forum_posts forum_posts_forum_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forum_posts
    ADD CONSTRAINT forum_posts_forum_id_fkey FOREIGN KEY (forum_id) REFERENCES public.forums(id) ON DELETE CASCADE;


--
-- Name: forum_posts forum_posts_parent_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forum_posts
    ADD CONSTRAINT forum_posts_parent_id_fkey FOREIGN KEY (parent_id) REFERENCES public.forum_posts(id) ON DELETE CASCADE;


--
-- Name: forum_posts forum_posts_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forum_posts
    ADD CONSTRAINT forum_posts_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: forums forums_created_by_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.forums
    ADD CONSTRAINT forums_created_by_fkey FOREIGN KEY (created_by) REFERENCES auth.users(id) ON DELETE SET NULL;


--
-- Name: freelance_gigs freelance_gigs_category_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.freelance_gigs
    ADD CONSTRAINT freelance_gigs_category_id_fkey FOREIGN KEY (category_id) REFERENCES public.service_categories(id);


--
-- Name: freelance_gigs freelance_gigs_client_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.freelance_gigs
    ADD CONSTRAINT freelance_gigs_client_id_fkey FOREIGN KEY (client_id) REFERENCES auth.users(id);


--
-- Name: freelance_gigs freelance_gigs_freelancer_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.freelance_gigs
    ADD CONSTRAINT freelance_gigs_freelancer_id_fkey FOREIGN KEY (freelancer_id) REFERENCES auth.users(id);


--
-- Name: group_members group_members_group_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.group_members
    ADD CONSTRAINT group_members_group_id_fkey FOREIGN KEY (group_id) REFERENCES public.chat_groups(id) ON DELETE CASCADE;


--
-- Name: group_post_comments group_post_comments_parent_comment_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.group_post_comments
    ADD CONSTRAINT group_post_comments_parent_comment_id_fkey FOREIGN KEY (parent_comment_id) REFERENCES public.group_post_comments(id) ON DELETE CASCADE;


--
-- Name: group_post_comments group_post_comments_post_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.group_post_comments
    ADD CONSTRAINT group_post_comments_post_id_fkey FOREIGN KEY (post_id) REFERENCES public.group_posts(id) ON DELETE CASCADE;


--
-- Name: group_post_comments group_post_comments_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.group_post_comments
    ADD CONSTRAINT group_post_comments_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: group_post_reactions group_post_reactions_post_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.group_post_reactions
    ADD CONSTRAINT group_post_reactions_post_id_fkey FOREIGN KEY (post_id) REFERENCES public.group_posts(id) ON DELETE CASCADE;


--
-- Name: group_post_reactions group_post_reactions_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.group_post_reactions
    ADD CONSTRAINT group_post_reactions_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: group_posts group_posts_group_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.group_posts
    ADD CONSTRAINT group_posts_group_id_fkey FOREIGN KEY (group_id) REFERENCES public.groups(id) ON DELETE CASCADE;


--
-- Name: group_posts group_posts_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.group_posts
    ADD CONSTRAINT group_posts_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: groups groups_creator_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.groups
    ADD CONSTRAINT groups_creator_id_fkey FOREIGN KEY (creator_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: id_verifications id_verifications_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.id_verifications
    ADD CONSTRAINT id_verifications_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: instructor_matches instructor_matches_instructor_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.instructor_matches
    ADD CONSTRAINT instructor_matches_instructor_id_fkey FOREIGN KEY (instructor_id) REFERENCES public.instructors(id) ON DELETE CASCADE;


--
-- Name: instructor_matches instructor_matches_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.instructor_matches
    ADD CONSTRAINT instructor_matches_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: instructors instructors_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.instructors
    ADD CONSTRAINT instructors_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: job_applications job_applications_applicant_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.job_applications
    ADD CONSTRAINT job_applications_applicant_id_fkey FOREIGN KEY (applicant_id) REFERENCES auth.users(id);


--
-- Name: job_applications job_applications_job_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.job_applications
    ADD CONSTRAINT job_applications_job_id_fkey FOREIGN KEY (job_id) REFERENCES public.job_listings(id) ON DELETE CASCADE;


--
-- Name: job_listings job_listings_category_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.job_listings
    ADD CONSTRAINT job_listings_category_id_fkey FOREIGN KEY (category_id) REFERENCES public.service_categories(id);


--
-- Name: job_listings job_listings_employer_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.job_listings
    ADD CONSTRAINT job_listings_employer_id_fkey FOREIGN KEY (employer_id) REFERENCES auth.users(id);


--
-- Name: listen_in_settings listen_in_settings_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.listen_in_settings
    ADD CONSTRAINT listen_in_settings_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: live_streams live_streams_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.live_streams
    ADD CONSTRAINT live_streams_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: marketplace_listings marketplace_listings_category_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.marketplace_listings
    ADD CONSTRAINT marketplace_listings_category_id_fkey FOREIGN KEY (category_id) REFERENCES public.marketplace_categories(id) ON DELETE SET NULL;


--
-- Name: marketplace_listings marketplace_listings_seller_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.marketplace_listings
    ADD CONSTRAINT marketplace_listings_seller_id_fkey FOREIGN KEY (seller_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: marketplace_reviews marketplace_reviews_listing_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.marketplace_reviews
    ADD CONSTRAINT marketplace_reviews_listing_id_fkey FOREIGN KEY (listing_id) REFERENCES public.marketplace_listings(id) ON DELETE CASCADE;


--
-- Name: marketplace_reviews marketplace_reviews_reviewer_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.marketplace_reviews
    ADD CONSTRAINT marketplace_reviews_reviewer_id_fkey FOREIGN KEY (reviewer_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: matching_preferences matching_preferences_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.matching_preferences
    ADD CONSTRAINT matching_preferences_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: media_library media_library_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.media_library
    ADD CONSTRAINT media_library_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: message_threads message_threads_participant1_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.message_threads
    ADD CONSTRAINT message_threads_participant1_id_fkey FOREIGN KEY (participant1_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: message_threads message_threads_participant2_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.message_threads
    ADD CONSTRAINT message_threads_participant2_id_fkey FOREIGN KEY (participant2_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: news_celebrations news_celebrations_submission_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.news_celebrations
    ADD CONSTRAINT news_celebrations_submission_id_fkey FOREIGN KEY (submission_id) REFERENCES public.news_submissions(id) ON DELETE CASCADE;


--
-- Name: news_celebrations news_celebrations_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.news_celebrations
    ADD CONSTRAINT news_celebrations_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: news_comments news_comments_submission_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.news_comments
    ADD CONSTRAINT news_comments_submission_id_fkey FOREIGN KEY (submission_id) REFERENCES public.news_submissions(id) ON DELETE CASCADE;


--
-- Name: news_comments news_comments_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.news_comments
    ADD CONSTRAINT news_comments_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: news_submissions news_submissions_category_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.news_submissions
    ADD CONSTRAINT news_submissions_category_id_fkey FOREIGN KEY (category_id) REFERENCES public.news_categories(id);


--
-- Name: news_submissions news_submissions_moderated_by_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.news_submissions
    ADD CONSTRAINT news_submissions_moderated_by_fkey FOREIGN KEY (moderated_by) REFERENCES auth.users(id);


--
-- Name: news_submissions news_submissions_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.news_submissions
    ADD CONSTRAINT news_submissions_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: office_members office_members_office_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.office_members
    ADD CONSTRAINT office_members_office_id_fkey FOREIGN KEY (office_id) REFERENCES public.offices(id) ON DELETE CASCADE;


--
-- Name: office_members office_members_professional_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.office_members
    ADD CONSTRAINT office_members_professional_id_fkey FOREIGN KEY (professional_id) REFERENCES public.professionals(id) ON DELETE CASCADE;


--
-- Name: offices offices_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.offices
    ADD CONSTRAINT offices_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id);


--
-- Name: partnership_messages partnership_messages_partnership_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.partnership_messages
    ADD CONSTRAINT partnership_messages_partnership_id_fkey FOREIGN KEY (partnership_id) REFERENCES public.accountability_partnerships(id) ON DELETE CASCADE;


--
-- Name: pet_profiles pet_profiles_owner_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.pet_profiles
    ADD CONSTRAINT pet_profiles_owner_id_fkey FOREIGN KEY (owner_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: platform_connections platform_connections_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.platform_connections
    ADD CONSTRAINT platform_connections_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: playlist_items playlist_items_playlist_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.playlist_items
    ADD CONSTRAINT playlist_items_playlist_id_fkey FOREIGN KEY (playlist_id) REFERENCES public.video_playlists(id) ON DELETE CASCADE;


--
-- Name: playlist_items playlist_items_video_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.playlist_items
    ADD CONSTRAINT playlist_items_video_id_fkey FOREIGN KEY (video_id) REFERENCES public.videos(id) ON DELETE CASCADE;


--
-- Name: pledges pledges_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.pledges
    ADD CONSTRAINT pledges_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: poll_options poll_options_poll_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.poll_options
    ADD CONSTRAINT poll_options_poll_id_fkey FOREIGN KEY (poll_id) REFERENCES public.polls(id) ON DELETE CASCADE;


--
-- Name: poll_votes poll_votes_option_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.poll_votes
    ADD CONSTRAINT poll_votes_option_id_fkey FOREIGN KEY (option_id) REFERENCES public.poll_options(id) ON DELETE CASCADE;


--
-- Name: poll_votes poll_votes_poll_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.poll_votes
    ADD CONSTRAINT poll_votes_poll_id_fkey FOREIGN KEY (poll_id) REFERENCES public.polls(id) ON DELETE CASCADE;


--
-- Name: poll_votes poll_votes_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.poll_votes
    ADD CONSTRAINT poll_votes_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: polls polls_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.polls
    ADD CONSTRAINT polls_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: post_comments post_comments_parent_comment_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.post_comments
    ADD CONSTRAINT post_comments_parent_comment_id_fkey FOREIGN KEY (parent_comment_id) REFERENCES public.post_comments(id) ON DELETE CASCADE;


--
-- Name: post_comments post_comments_post_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.post_comments
    ADD CONSTRAINT post_comments_post_id_fkey FOREIGN KEY (post_id) REFERENCES public.social_posts(id) ON DELETE CASCADE;


--
-- Name: post_comments post_comments_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.post_comments
    ADD CONSTRAINT post_comments_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: post_reactions post_reactions_post_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.post_reactions
    ADD CONSTRAINT post_reactions_post_id_fkey FOREIGN KEY (post_id) REFERENCES public.social_posts(id) ON DELETE CASCADE;


--
-- Name: post_reactions post_reactions_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.post_reactions
    ADD CONSTRAINT post_reactions_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: post_shares post_shares_post_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.post_shares
    ADD CONSTRAINT post_shares_post_id_fkey FOREIGN KEY (post_id) REFERENCES public.social_posts(id) ON DELETE CASCADE;


--
-- Name: post_shares post_shares_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.post_shares
    ADD CONSTRAINT post_shares_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: practice_tasks practice_tasks_topic_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.practice_tasks
    ADD CONSTRAINT practice_tasks_topic_id_fkey FOREIGN KEY (topic_id) REFERENCES public.devotional_topics(id) ON DELETE CASCADE;


--
-- Name: presentations presentations_folder_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.presentations
    ADD CONSTRAINT presentations_folder_id_fkey FOREIGN KEY (folder_id) REFERENCES public.folders(id) ON DELETE SET NULL;


--
-- Name: products products_category_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.products
    ADD CONSTRAINT products_category_id_fkey FOREIGN KEY (category_id) REFERENCES public.categories(id);


--
-- Name: professional_profiles professional_profiles_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.professional_profiles
    ADD CONSTRAINT professional_profiles_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: professionals professionals_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.professionals
    ADD CONSTRAINT professionals_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id);


--
-- Name: saved_content saved_content_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.saved_content
    ADD CONSTRAINT saved_content_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: service_categories service_categories_parent_category_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.service_categories
    ADD CONSTRAINT service_categories_parent_category_id_fkey FOREIGN KEY (parent_category_id) REFERENCES public.service_categories(id);


--
-- Name: services services_professional_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.services
    ADD CONSTRAINT services_professional_id_fkey FOREIGN KEY (professional_id) REFERENCES public.professionals(id) ON DELETE CASCADE;


--
-- Name: social_posts social_posts_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.social_posts
    ADD CONSTRAINT social_posts_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: soulconnect_conversations soulconnect_conversations_match_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.soulconnect_conversations
    ADD CONSTRAINT soulconnect_conversations_match_id_fkey FOREIGN KEY (match_id) REFERENCES public.soulconnect_matches(id) ON DELETE CASCADE;


--
-- Name: soulconnect_endorsements soulconnect_endorsements_profile_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.soulconnect_endorsements
    ADD CONSTRAINT soulconnect_endorsements_profile_id_fkey FOREIGN KEY (profile_id) REFERENCES public.soulconnect_profiles(id) ON DELETE CASCADE;


--
-- Name: soulconnect_matches soulconnect_matches_matched_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.soulconnect_matches
    ADD CONSTRAINT soulconnect_matches_matched_user_id_fkey FOREIGN KEY (matched_user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: soulconnect_matches soulconnect_matches_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.soulconnect_matches
    ADD CONSTRAINT soulconnect_matches_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: soulconnect_messages soulconnect_messages_conversation_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.soulconnect_messages
    ADD CONSTRAINT soulconnect_messages_conversation_id_fkey FOREIGN KEY (conversation_id) REFERENCES public.soulconnect_conversations(id) ON DELETE CASCADE;


--
-- Name: soulconnect_messages soulconnect_messages_sender_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.soulconnect_messages
    ADD CONSTRAINT soulconnect_messages_sender_id_fkey FOREIGN KEY (sender_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: soulconnect_prayer_requests soulconnect_prayer_requests_match_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.soulconnect_prayer_requests
    ADD CONSTRAINT soulconnect_prayer_requests_match_id_fkey FOREIGN KEY (match_id) REFERENCES public.soulconnect_matches(id) ON DELETE CASCADE;


--
-- Name: soulconnect_prayer_requests soulconnect_prayer_requests_recipient_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.soulconnect_prayer_requests
    ADD CONSTRAINT soulconnect_prayer_requests_recipient_id_fkey FOREIGN KEY (recipient_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: soulconnect_prayer_requests soulconnect_prayer_requests_requester_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.soulconnect_prayer_requests
    ADD CONSTRAINT soulconnect_prayer_requests_requester_id_fkey FOREIGN KEY (requester_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: soulconnect_profiles soulconnect_profiles_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.soulconnect_profiles
    ADD CONSTRAINT soulconnect_profiles_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: spreadsheets spreadsheets_folder_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.spreadsheets
    ADD CONSTRAINT spreadsheets_folder_id_fkey FOREIGN KEY (folder_id) REFERENCES public.folders(id) ON DELETE SET NULL;


--
-- Name: stream_chats stream_chats_stream_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.stream_chats
    ADD CONSTRAINT stream_chats_stream_id_fkey FOREIGN KEY (stream_id) REFERENCES public.live_streams(id) ON DELETE CASCADE;


--
-- Name: stream_chats stream_chats_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.stream_chats
    ADD CONSTRAINT stream_chats_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: user_badges user_badges_badge_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.user_badges
    ADD CONSTRAINT user_badges_badge_id_fkey FOREIGN KEY (badge_id) REFERENCES public.badges(id) ON DELETE CASCADE;


--
-- Name: user_badges user_badges_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.user_badges
    ADD CONSTRAINT user_badges_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: user_habits_goals user_habits_goals_accountability_partner_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.user_habits_goals
    ADD CONSTRAINT user_habits_goals_accountability_partner_id_fkey FOREIGN KEY (accountability_partner_id) REFERENCES auth.users(id);


--
-- Name: user_habits_goals user_habits_goals_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.user_habits_goals
    ADD CONSTRAINT user_habits_goals_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: user_interests user_interests_interest_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.user_interests
    ADD CONSTRAINT user_interests_interest_id_fkey FOREIGN KEY (interest_id) REFERENCES public.interests(id) ON DELETE CASCADE;


--
-- Name: user_interests user_interests_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.user_interests
    ADD CONSTRAINT user_interests_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: user_levels user_levels_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.user_levels
    ADD CONSTRAINT user_levels_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: user_practice_completions user_practice_completions_task_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.user_practice_completions
    ADD CONSTRAINT user_practice_completions_task_id_fkey FOREIGN KEY (task_id) REFERENCES public.practice_tasks(id) ON DELETE CASCADE;


--
-- Name: user_relationships user_relationships_connection_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.user_relationships
    ADD CONSTRAINT user_relationships_connection_id_fkey FOREIGN KEY (connection_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: user_relationships user_relationships_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.user_relationships
    ADD CONSTRAINT user_relationships_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: user_roles user_roles_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.user_roles
    ADD CONSTRAINT user_roles_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: user_states user_states_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.user_states
    ADD CONSTRAINT user_states_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: video_analytics video_analytics_video_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.video_analytics
    ADD CONSTRAINT video_analytics_video_id_fkey FOREIGN KEY (video_id) REFERENCES public.videos(id) ON DELETE CASCADE;


--
-- Name: video_channels video_channels_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.video_channels
    ADD CONSTRAINT video_channels_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: video_comments video_comments_parent_comment_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.video_comments
    ADD CONSTRAINT video_comments_parent_comment_id_fkey FOREIGN KEY (parent_comment_id) REFERENCES public.video_comments(id) ON DELETE CASCADE;


--
-- Name: video_comments video_comments_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.video_comments
    ADD CONSTRAINT video_comments_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: video_comments video_comments_video_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.video_comments
    ADD CONSTRAINT video_comments_video_id_fkey FOREIGN KEY (video_id) REFERENCES public.videos(id) ON DELETE CASCADE;


--
-- Name: video_likes video_likes_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.video_likes
    ADD CONSTRAINT video_likes_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: video_likes video_likes_video_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.video_likes
    ADD CONSTRAINT video_likes_video_id_fkey FOREIGN KEY (video_id) REFERENCES public.videos(id) ON DELETE CASCADE;


--
-- Name: video_playlists video_playlists_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.video_playlists
    ADD CONSTRAINT video_playlists_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: video_views video_views_video_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.video_views
    ADD CONSTRAINT video_views_video_id_fkey FOREIGN KEY (video_id) REFERENCES public.videos(id) ON DELETE CASCADE;


--
-- Name: video_views video_views_viewer_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.video_views
    ADD CONSTRAINT video_views_viewer_id_fkey FOREIGN KEY (viewer_id) REFERENCES auth.users(id) ON DELETE SET NULL;


--
-- Name: videos videos_channel_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.videos
    ADD CONSTRAINT videos_channel_id_fkey FOREIGN KEY (channel_id) REFERENCES public.video_channels(id) ON DELETE CASCADE;


--
-- Name: voter_rolls voter_rolls_ballot_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.voter_rolls
    ADD CONSTRAINT voter_rolls_ballot_id_fkey FOREIGN KEY (ballot_id) REFERENCES public.ballots(id) ON DELETE CASCADE;


--
-- Name: voter_rolls voter_rolls_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.voter_rolls
    ADD CONSTRAINT voter_rolls_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: votes votes_ballot_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.votes
    ADD CONSTRAINT votes_ballot_id_fkey FOREIGN KEY (ballot_id) REFERENCES public.ballots(id) ON DELETE CASCADE;


--
-- Name: votes votes_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.votes
    ADD CONSTRAINT votes_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: work_contracts work_contracts_client_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.work_contracts
    ADD CONSTRAINT work_contracts_client_id_fkey FOREIGN KEY (client_id) REFERENCES auth.users(id);


--
-- Name: work_contracts work_contracts_freelancer_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.work_contracts
    ADD CONSTRAINT work_contracts_freelancer_id_fkey FOREIGN KEY (freelancer_id) REFERENCES auth.users(id);


--
-- Name: work_contracts work_contracts_gig_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.work_contracts
    ADD CONSTRAINT work_contracts_gig_id_fkey FOREIGN KEY (gig_id) REFERENCES public.freelance_gigs(id);


--
-- Name: work_life_balance_selections work_life_balance_selections_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.work_life_balance_selections
    ADD CONSTRAINT work_life_balance_selections_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.profiles(user_id) ON DELETE CASCADE;


--
-- Name: work_reviews work_reviews_contract_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.work_reviews
    ADD CONSTRAINT work_reviews_contract_id_fkey FOREIGN KEY (contract_id) REFERENCES public.work_contracts(id);


--
-- Name: work_reviews work_reviews_reviewed_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.work_reviews
    ADD CONSTRAINT work_reviews_reviewed_id_fkey FOREIGN KEY (reviewed_id) REFERENCES auth.users(id);


--
-- Name: work_reviews work_reviews_reviewer_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.work_reviews
    ADD CONSTRAINT work_reviews_reviewer_id_fkey FOREIGN KEY (reviewer_id) REFERENCES auth.users(id);


--
-- Name: ballots Active ballots viewable by eligible voters; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Active ballots viewable by eligible voters" ON public.ballots FOR SELECT USING (((status = 'active'::public.ballot_status) AND ((group_id IS NULL) OR (EXISTS ( SELECT 1
   FROM public.group_members
  WHERE ((group_members.group_id = ballots.group_id) AND (group_members.user_id = auth.uid())))) OR (EXISTS ( SELECT 1
   FROM public.voter_rolls
  WHERE ((voter_rolls.ballot_id = ballots.id) AND (voter_rolls.user_id = auth.uid())))))));


--
-- Name: soulconnect_profiles Active profiles are viewable by authenticated users; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Active profiles are viewable by authenticated users" ON public.soulconnect_profiles FOR SELECT USING (((is_active = true) AND (auth.role() = 'authenticated'::text)));


--
-- Name: group_members Admins and owners can add members; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Admins and owners can add members" ON public.group_members FOR INSERT WITH CHECK (((EXISTS ( SELECT 1
   FROM public.group_members group_members_1
  WHERE ((group_members_1.group_id = group_members_1.group_id) AND (group_members_1.user_id = auth.uid()) AND (group_members_1.role = ANY (ARRAY['owner'::text, 'admin'::text]))))) OR ((user_id = auth.uid()) AND (EXISTS ( SELECT 1
   FROM public.groups
  WHERE ((groups.id = group_members.group_id) AND (groups.visibility = 'public'::text)))))));


--
-- Name: group_members Admins and owners can update member roles; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Admins and owners can update member roles" ON public.group_members FOR UPDATE USING ((EXISTS ( SELECT 1
   FROM public.group_members gm
  WHERE ((gm.group_id = group_members.group_id) AND (gm.user_id = auth.uid()) AND (gm.role = ANY (ARRAY['owner'::text, 'admin'::text]))))));


--
-- Name: id_verifications Admins can update ID verifications; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Admins can update ID verifications" ON public.id_verifications FOR UPDATE USING (public.has_role(auth.uid(), 'admin'::public.app_role));


--
-- Name: crisis_events Admins can update crisis events; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Admins can update crisis events" ON public.crisis_events FOR UPDATE USING (public.has_role(auth.uid(), 'admin'::public.app_role));


--
-- Name: id_verifications Admins can view all ID verifications; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Admins can view all ID verifications" ON public.id_verifications FOR SELECT USING (public.has_role(auth.uid(), 'admin'::public.app_role));


--
-- Name: crisis_events Admins can view all crisis events; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Admins can view all crisis events" ON public.crisis_events FOR SELECT USING (public.has_role(auth.uid(), 'admin'::public.app_role));


--
-- Name: news_comments Admins moderate comments; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Admins moderate comments" ON public.news_comments FOR UPDATE USING (public.has_role(auth.uid(), 'admin'::public.app_role));


--
-- Name: news_submissions Admins moderate submissions; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Admins moderate submissions" ON public.news_submissions FOR UPDATE USING (public.has_role(auth.uid(), 'admin'::public.app_role));


--
-- Name: ballot_audit_log Admins view all audit logs; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Admins view all audit logs" ON public.ballot_audit_log FOR SELECT USING (public.has_role(auth.uid(), 'admin'::public.app_role));


--
-- Name: news_submissions Admins view all submissions; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Admins view all submissions" ON public.news_submissions FOR SELECT USING (public.has_role(auth.uid(), 'admin'::public.app_role));


--
-- Name: ad_campaigns Advertisers can create campaigns; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Advertisers can create campaigns" ON public.ad_campaigns FOR INSERT WITH CHECK ((EXISTS ( SELECT 1
   FROM public.advertisers
  WHERE ((advertisers.id = ad_campaigns.advertiser_id) AND (advertisers.user_id = auth.uid())))));


--
-- Name: ad_campaigns Advertisers can delete their own campaigns; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Advertisers can delete their own campaigns" ON public.ad_campaigns FOR DELETE USING ((EXISTS ( SELECT 1
   FROM public.advertisers
  WHERE ((advertisers.id = ad_campaigns.advertiser_id) AND (advertisers.user_id = auth.uid())))));


--
-- Name: ad_creative_assets Advertisers can manage campaign assets; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Advertisers can manage campaign assets" ON public.ad_creative_assets USING ((EXISTS ( SELECT 1
   FROM (public.ad_campaigns ac
     JOIN public.advertisers a ON ((a.id = ac.advertiser_id)))
  WHERE ((ac.id = ad_creative_assets.campaign_id) AND (a.user_id = auth.uid())))));


--
-- Name: ad_campaigns Advertisers can update their own campaigns; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Advertisers can update their own campaigns" ON public.ad_campaigns FOR UPDATE USING ((EXISTS ( SELECT 1
   FROM public.advertisers
  WHERE ((advertisers.id = ad_campaigns.advertiser_id) AND (advertisers.user_id = auth.uid())))));


--
-- Name: ad_campaigns Advertisers can view their own campaigns; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Advertisers can view their own campaigns" ON public.ad_campaigns FOR SELECT USING ((EXISTS ( SELECT 1
   FROM public.advertisers
  WHERE ((advertisers.id = ad_campaigns.advertiser_id) AND (advertisers.user_id = auth.uid())))));


--
-- Name: video_views Anyone can create video views; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can create video views" ON public.video_views FOR INSERT WITH CHECK (true);


--
-- Name: event_rsvps Anyone can view RSVPs for public events; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can view RSVPs for public events" ON public.event_rsvps FOR SELECT USING (((EXISTS ( SELECT 1
   FROM public.events
  WHERE ((events.id = event_rsvps.event_id) AND ((events.is_public = true) OR (events.creator_id = auth.uid()))))) OR (user_id = auth.uid())));


--
-- Name: donation_campaigns Anyone can view active campaigns; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can view active campaigns" ON public.donation_campaigns FOR SELECT USING ((status = 'active'::text));


--
-- Name: job_listings Anyone can view active job listings; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can view active job listings" ON public.job_listings FOR SELECT USING (((status = 'active'::text) OR (employer_id = auth.uid())));


--
-- Name: marketplace_listings Anyone can view active listings; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can view active listings" ON public.marketplace_listings FOR SELECT USING ((status = 'active'::text));


--
-- Name: services Anyone can view active services; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can view active services" ON public.services FOR SELECT USING ((is_active = true));


--
-- Name: badges Anyone can view badges; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can view badges" ON public.badges FOR SELECT USING (true);


--
-- Name: campaign_updates Anyone can view campaign updates; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can view campaign updates" ON public.campaign_updates FOR SELECT USING (true);


--
-- Name: activity_categories Anyone can view categories; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can view categories" ON public.activity_categories FOR SELECT USING (true);


--
-- Name: marketplace_categories Anyone can view categories; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can view categories" ON public.marketplace_categories FOR SELECT USING (true);


--
-- Name: stream_chats Anyone can view chats for live streams; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can view chats for live streams" ON public.stream_chats FOR SELECT USING ((EXISTS ( SELECT 1
   FROM public.live_streams
  WHERE ((live_streams.id = stream_chats.stream_id) AND (live_streams.status = 'live'::text)))));


--
-- Name: article_comments Anyone can view comments on published articles; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can view comments on published articles" ON public.article_comments FOR SELECT USING ((EXISTS ( SELECT 1
   FROM public.articles
  WHERE ((articles.id = article_comments.article_id) AND (articles.is_published = true)))));


--
-- Name: post_comments Anyone can view comments on visible posts; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can view comments on visible posts" ON public.post_comments FOR SELECT USING ((EXISTS ( SELECT 1
   FROM public.social_posts
  WHERE ((social_posts.id = post_comments.post_id) AND ((social_posts.visibility = 'public'::text) OR (social_posts.user_id = auth.uid()) OR ((social_posts.visibility = 'connections'::text) AND (EXISTS ( SELECT 1
           FROM public.connections
          WHERE (((connections.follower_id = auth.uid()) AND (connections.following_id = social_posts.user_id) AND (connections.status = 'accepted'::text)) OR ((connections.following_id = auth.uid()) AND (connections.follower_id = social_posts.user_id) AND (connections.status = 'accepted'::text)))))))))));


--
-- Name: community_posts Anyone can view community posts; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can view community posts" ON public.community_posts FOR SELECT USING (true);


--
-- Name: devotionals Anyone can view devotionals; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can view devotionals" ON public.devotionals FOR SELECT USING (true);


--
-- Name: endorsements Anyone can view endorsements; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can view endorsements" ON public.endorsements FOR SELECT USING (true);


--
-- Name: instructors Anyone can view instructors; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can view instructors" ON public.instructors FOR SELECT USING (true);


--
-- Name: article_likes Anyone can view likes; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can view likes" ON public.article_likes FOR SELECT USING (true);


--
-- Name: donations Anyone can view non-anonymous donations; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can view non-anonymous donations" ON public.donations FOR SELECT USING ((is_anonymous = false));


--
-- Name: video_comments Anyone can view non-moderated comments; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can view non-moderated comments" ON public.video_comments FOR SELECT USING ((is_moderated = false));


--
-- Name: office_members Anyone can view office members; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can view office members" ON public.office_members FOR SELECT USING (true);


--
-- Name: offices Anyone can view offices; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can view offices" ON public.offices FOR SELECT USING (true);


--
-- Name: freelance_gigs Anyone can view open gigs; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can view open gigs" ON public.freelance_gigs FOR SELECT USING (((status = 'open'::text) OR (client_id = auth.uid()) OR (freelancer_id = auth.uid())));


--
-- Name: poll_options Anyone can view poll options; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can view poll options" ON public.poll_options FOR SELECT USING (true);


--
-- Name: polls Anyone can view polls; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can view polls" ON public.polls FOR SELECT USING (true);


--
-- Name: forum_posts Anyone can view posts in accessible forums; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can view posts in accessible forums" ON public.forum_posts FOR SELECT USING ((EXISTS ( SELECT 1
   FROM public.forums
  WHERE ((forums.id = forum_posts.forum_id) AND ((NOT forums.is_private) OR (EXISTS ( SELECT 1
           FROM public.forum_members
          WHERE ((forum_members.forum_id = forums.id) AND (forum_members.user_id = auth.uid())))))))));


--
-- Name: practice_tasks Anyone can view practice tasks; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can view practice tasks" ON public.practice_tasks FOR SELECT USING (true);


--
-- Name: professional_profiles Anyone can view professional profiles; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can view professional profiles" ON public.professional_profiles FOR SELECT USING (true);


--
-- Name: video_channels Anyone can view public channels; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can view public channels" ON public.video_channels FOR SELECT USING (true);


--
-- Name: conference_rooms Anyone can view public conference rooms; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can view public conference rooms" ON public.conference_rooms FOR SELECT USING (true);


--
-- Name: events Anyone can view public events; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can view public events" ON public.events FOR SELECT USING (((is_public = true) OR (creator_id = auth.uid()) OR (EXISTS ( SELECT 1
   FROM public.event_rsvps
  WHERE ((event_rsvps.event_id = events.id) AND (event_rsvps.user_id = auth.uid()))))));


--
-- Name: forum_members Anyone can view public forum members; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can view public forum members" ON public.forum_members FOR SELECT USING (((EXISTS ( SELECT 1
   FROM public.forums
  WHERE ((forums.id = forum_members.forum_id) AND (NOT forums.is_private)))) OR (user_id = auth.uid())));


--
-- Name: forums Anyone can view public forums; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can view public forums" ON public.forums FOR SELECT USING (((NOT is_private) OR (EXISTS ( SELECT 1
   FROM public.forum_members
  WHERE ((forum_members.forum_id = forums.id) AND (forum_members.user_id = auth.uid()))))));


--
-- Name: groups Anyone can view public groups; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can view public groups" ON public.groups FOR SELECT USING (((visibility = 'public'::text) OR (id IN ( SELECT group_members.group_id
   FROM public.group_members
  WHERE (group_members.user_id = auth.uid())))));


--
-- Name: playlist_items Anyone can view public playlist items; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can view public playlist items" ON public.playlist_items FOR SELECT USING ((EXISTS ( SELECT 1
   FROM public.video_playlists
  WHERE ((video_playlists.id = playlist_items.playlist_id) AND ((video_playlists.is_public = true) OR (video_playlists.user_id = auth.uid()))))));


--
-- Name: video_playlists Anyone can view public playlists; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can view public playlists" ON public.video_playlists FOR SELECT USING (((is_public = true) OR (user_id = auth.uid())));


--
-- Name: social_posts Anyone can view public posts; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can view public posts" ON public.social_posts FOR SELECT USING (((visibility = 'public'::text) OR (user_id = auth.uid()) OR ((visibility = 'connections'::text) AND (EXISTS ( SELECT 1
   FROM public.connections
  WHERE (((connections.follower_id = auth.uid()) AND (connections.following_id = social_posts.user_id) AND (connections.status = 'accepted'::text)) OR ((connections.following_id = auth.uid()) AND (connections.follower_id = social_posts.user_id) AND (connections.status = 'accepted'::text))))))));


--
-- Name: videos Anyone can view public videos; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can view public videos" ON public.videos FOR SELECT USING (((visibility = 'public'::text) OR (EXISTS ( SELECT 1
   FROM public.video_channels
  WHERE ((video_channels.id = videos.channel_id) AND (video_channels.user_id = auth.uid()))))));


--
-- Name: articles Anyone can view published articles; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can view published articles" ON public.articles FOR SELECT USING ((is_published = true));


--
-- Name: content_series Anyone can view published series; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can view published series" ON public.content_series FOR SELECT USING ((is_published = true));


--
-- Name: forum_post_reactions Anyone can view reactions; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can view reactions" ON public.forum_post_reactions FOR SELECT USING (true);


--
-- Name: post_reactions Anyone can view reactions on visible posts; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can view reactions on visible posts" ON public.post_reactions FOR SELECT USING ((EXISTS ( SELECT 1
   FROM public.social_posts
  WHERE ((social_posts.id = post_reactions.post_id) AND ((social_posts.visibility = 'public'::text) OR (social_posts.user_id = auth.uid()) OR ((social_posts.visibility = 'connections'::text) AND (EXISTS ( SELECT 1
           FROM public.connections
          WHERE (((connections.follower_id = auth.uid()) AND (connections.following_id = social_posts.user_id) AND (connections.status = 'accepted'::text)) OR ((connections.following_id = auth.uid()) AND (connections.follower_id = social_posts.user_id) AND (connections.status = 'accepted'::text)))))))))));


--
-- Name: event_reviews Anyone can view reviews; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can view reviews" ON public.event_reviews FOR SELECT USING (true);


--
-- Name: marketplace_reviews Anyone can view reviews; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can view reviews" ON public.marketplace_reviews FOR SELECT USING (true);


--
-- Name: service_categories Anyone can view service categories; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can view service categories" ON public.service_categories FOR SELECT USING (true);


--
-- Name: post_shares Anyone can view shares on visible posts; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can view shares on visible posts" ON public.post_shares FOR SELECT USING ((EXISTS ( SELECT 1
   FROM public.social_posts
  WHERE ((social_posts.id = post_shares.post_id) AND ((social_posts.visibility = 'public'::text) OR (social_posts.user_id = auth.uid()) OR ((social_posts.visibility = 'connections'::text) AND (EXISTS ( SELECT 1
           FROM public.connections
          WHERE (((connections.follower_id = auth.uid()) AND (connections.following_id = social_posts.user_id) AND (connections.status = 'accepted'::text)) OR ((connections.following_id = auth.uid()) AND (connections.follower_id = social_posts.user_id) AND (connections.status = 'accepted'::text)))))))))));


--
-- Name: channel_subscriptions Anyone can view subscription counts; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can view subscription counts" ON public.channel_subscriptions FOR SELECT USING (true);


--
-- Name: devotional_topics Anyone can view topics; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can view topics" ON public.devotional_topics FOR SELECT USING (true);


--
-- Name: user_badges Anyone can view user badges; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can view user badges" ON public.user_badges FOR SELECT USING (true);


--
-- Name: user_levels Anyone can view user levels; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can view user levels" ON public.user_levels FOR SELECT USING (true);


--
-- Name: video_likes Anyone can view video likes; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can view video likes" ON public.video_likes FOR SELECT USING (true);


--
-- Name: poll_votes Anyone can view vote counts; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can view vote counts" ON public.poll_votes FOR SELECT USING (true);


--
-- Name: work_reviews Anyone can view work reviews; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Anyone can view work reviews" ON public.work_reviews FOR SELECT USING (true);


--
-- Name: groups Authenticated users can create groups; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Authenticated users can create groups" ON public.groups FOR INSERT WITH CHECK ((auth.uid() = creator_id));


--
-- Name: professionals Authenticated users can view professionals; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Authenticated users can view professionals" ON public.professionals FOR SELECT TO authenticated USING (true);


--
-- Name: voter_rolls Ballot creators manage voter rolls; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Ballot creators manage voter rolls" ON public.voter_rolls USING ((EXISTS ( SELECT 1
   FROM public.ballots
  WHERE ((ballots.id = voter_rolls.ballot_id) AND (ballots.creator_id = auth.uid())))));


--
-- Name: ballot_audit_log Ballot creators view audit logs; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Ballot creators view audit logs" ON public.ballot_audit_log FOR SELECT USING ((EXISTS ( SELECT 1
   FROM public.ballots
  WHERE ((ballots.id = ballot_audit_log.ballot_id) AND (ballots.creator_id = auth.uid())))));


--
-- Name: voter_rolls Ballot creators view voter rolls; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Ballot creators view voter rolls" ON public.voter_rolls FOR SELECT USING ((EXISTS ( SELECT 1
   FROM public.ballots
  WHERE ((ballots.id = voter_rolls.ballot_id) AND (ballots.creator_id = auth.uid())))));


--
-- Name: votes Ballot creators view votes on their ballots; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Ballot creators view votes on their ballots" ON public.votes FOR SELECT USING (((NOT is_anonymous) AND (EXISTS ( SELECT 1
   FROM public.ballots
  WHERE ((ballots.id = votes.ballot_id) AND (ballots.creator_id = auth.uid()))))));


--
-- Name: campaign_updates Campaign creators can create updates; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Campaign creators can create updates" ON public.campaign_updates FOR INSERT WITH CHECK ((EXISTS ( SELECT 1
   FROM public.donation_campaigns
  WHERE ((donation_campaigns.id = campaign_updates.campaign_id) AND (donation_campaigns.user_id = auth.uid())))));


--
-- Name: donations Campaign creators can view all donations to their campaigns; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Campaign creators can view all donations to their campaigns" ON public.donations FOR SELECT USING ((EXISTS ( SELECT 1
   FROM public.donation_campaigns
  WHERE ((donation_campaigns.id = donations.campaign_id) AND (donation_campaigns.user_id = auth.uid())))));


--
-- Name: categories Categories are viewable by everyone; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Categories are viewable by everyone" ON public.categories FOR SELECT USING (true);


--
-- Name: news_categories Categories viewable by everyone; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Categories viewable by everyone" ON public.news_categories FOR SELECT USING (true);


--
-- Name: news_celebrations Celebrations viewable with submissions; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Celebrations viewable with submissions" ON public.news_celebrations FOR SELECT USING ((EXISTS ( SELECT 1
   FROM public.news_submissions
  WHERE ((news_submissions.id = news_celebrations.submission_id) AND (news_submissions.status = 'published'::text)))));


--
-- Name: videos Channel owners can create videos; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Channel owners can create videos" ON public.videos FOR INSERT WITH CHECK ((EXISTS ( SELECT 1
   FROM public.video_channels
  WHERE ((video_channels.id = videos.channel_id) AND (video_channels.user_id = auth.uid())))));


--
-- Name: videos Channel owners can delete their videos; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Channel owners can delete their videos" ON public.videos FOR DELETE USING ((EXISTS ( SELECT 1
   FROM public.video_channels
  WHERE ((video_channels.id = videos.channel_id) AND (video_channels.user_id = auth.uid())))));


--
-- Name: video_comments Channel owners can moderate comments on their videos; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Channel owners can moderate comments on their videos" ON public.video_comments FOR UPDATE USING ((EXISTS ( SELECT 1
   FROM (public.videos
     JOIN public.video_channels ON ((videos.channel_id = video_channels.id)))
  WHERE ((videos.id = video_comments.video_id) AND (video_channels.user_id = auth.uid())))));


--
-- Name: videos Channel owners can update their videos; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Channel owners can update their videos" ON public.videos FOR UPDATE USING ((EXISTS ( SELECT 1
   FROM public.video_channels
  WHERE ((video_channels.id = videos.channel_id) AND (video_channels.user_id = auth.uid())))));


--
-- Name: video_analytics Channel owners can view their analytics; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Channel owners can view their analytics" ON public.video_analytics FOR SELECT USING ((EXISTS ( SELECT 1
   FROM (public.videos
     JOIN public.video_channels ON ((videos.channel_id = video_channels.id)))
  WHERE ((videos.id = video_analytics.video_id) AND (video_channels.user_id = auth.uid())))));


--
-- Name: work_contracts Clients can create contracts; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Clients can create contracts" ON public.work_contracts FOR INSERT WITH CHECK ((auth.uid() = client_id));


--
-- Name: freelance_gigs Clients can create gigs; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Clients can create gigs" ON public.freelance_gigs FOR INSERT WITH CHECK ((auth.uid() = client_id));


--
-- Name: freelance_gigs Clients can delete their own gigs; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Clients can delete their own gigs" ON public.freelance_gigs FOR DELETE USING ((auth.uid() = client_id));


--
-- Name: freelance_gigs Clients can update their own gigs; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Clients can update their own gigs" ON public.freelance_gigs FOR UPDATE USING ((auth.uid() = client_id));


--
-- Name: group_post_comments Comment authors and moderators can delete comments; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Comment authors and moderators can delete comments" ON public.group_post_comments FOR DELETE USING (((user_id = auth.uid()) OR (EXISTS ( SELECT 1
   FROM (public.group_posts gp
     JOIN public.group_members gm ON ((gp.group_id = gm.group_id)))
  WHERE ((gp.id = group_post_comments.post_id) AND (gm.user_id = auth.uid()) AND (gm.role = ANY (ARRAY['owner'::text, 'admin'::text, 'moderator'::text])))))));


--
-- Name: group_post_comments Comment authors can update their comments; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Comment authors can update their comments" ON public.group_post_comments FOR UPDATE USING ((auth.uid() = user_id));


--
-- Name: news_comments Comments viewable with submissions; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Comments viewable with submissions" ON public.news_comments FOR SELECT USING (((is_approved = true) AND (EXISTS ( SELECT 1
   FROM public.news_submissions
  WHERE ((news_submissions.id = news_comments.submission_id) AND (news_submissions.status = 'published'::text))))));


--
-- Name: work_reviews Contract parties can create reviews; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Contract parties can create reviews" ON public.work_reviews FOR INSERT WITH CHECK (((auth.uid() = reviewer_id) AND (reviewer_id <> reviewed_id) AND (EXISTS ( SELECT 1
   FROM public.work_contracts
  WHERE ((work_contracts.id = work_reviews.contract_id) AND ((work_contracts.client_id = auth.uid()) OR (work_contracts.freelancer_id = auth.uid())))))));


--
-- Name: work_contracts Contract parties can update contracts; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Contract parties can update contracts" ON public.work_contracts FOR UPDATE USING (((auth.uid() = client_id) OR (auth.uid() = freelancer_id)));


--
-- Name: work_contracts Contract parties can view contracts; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Contract parties can view contracts" ON public.work_contracts FOR SELECT USING (((auth.uid() = client_id) OR (auth.uid() = freelancer_id)));


--
-- Name: events Creators can delete their events; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Creators can delete their events" ON public.events FOR DELETE USING ((auth.uid() = creator_id));


--
-- Name: events Creators can update their events; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Creators can update their events" ON public.events FOR UPDATE USING ((auth.uid() = creator_id));


--
-- Name: ballots Creators delete own ballots; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Creators delete own ballots" ON public.ballots FOR DELETE USING ((auth.uid() = creator_id));


--
-- Name: ballots Creators update own ballots; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Creators update own ballots" ON public.ballots FOR UPDATE USING ((auth.uid() = creator_id));


--
-- Name: ballot_discussions Discussions viewable by eligible voters; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Discussions viewable by eligible voters" ON public.ballot_discussions FOR SELECT USING ((EXISTS ( SELECT 1
   FROM public.ballots
  WHERE ((ballots.id = ballot_discussions.ballot_id) AND (ballots.allow_discussion = true) AND ((ballots.group_id IS NULL) OR (EXISTS ( SELECT 1
           FROM public.group_members
          WHERE ((group_members.group_id = ballots.group_id) AND (group_members.user_id = auth.uid())))) OR (EXISTS ( SELECT 1
           FROM public.voter_rolls
          WHERE ((voter_rolls.ballot_id = ballots.id) AND (voter_rolls.user_id = auth.uid())))))))));


--
-- Name: donations Donors can view their own donations; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Donors can view their own donations" ON public.donations FOR SELECT USING ((auth.uid() = donor_id));


--
-- Name: job_listings Employers can create job listings; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Employers can create job listings" ON public.job_listings FOR INSERT WITH CHECK ((auth.uid() = employer_id));


--
-- Name: job_listings Employers can delete their own job listings; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Employers can delete their own job listings" ON public.job_listings FOR DELETE USING ((auth.uid() = employer_id));


--
-- Name: job_listings Employers can update their own job listings; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Employers can update their own job listings" ON public.job_listings FOR UPDATE USING ((auth.uid() = employer_id));


--
-- Name: job_applications Employers can view applications for their jobs; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Employers can view applications for their jobs" ON public.job_applications FOR SELECT USING (((EXISTS ( SELECT 1
   FROM public.job_listings
  WHERE ((job_listings.id = job_applications.job_id) AND (job_listings.employer_id = auth.uid())))) OR (applicant_id = auth.uid())));


--
-- Name: soulconnect_endorsements Endorsements are viewable by authenticated users; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Endorsements are viewable by authenticated users" ON public.soulconnect_endorsements FOR SELECT USING ((auth.role() = 'authenticated'::text));


--
-- Name: interests Everyone can view interests; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Everyone can view interests" ON public.interests FOR SELECT USING (true);


--
-- Name: user_interests Everyone can view user interests; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Everyone can view user interests" ON public.user_interests FOR SELECT USING (true);


--
-- Name: forum_posts Forum members can create posts; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Forum members can create posts" ON public.forum_posts FOR INSERT WITH CHECK (((auth.uid() = user_id) AND (EXISTS ( SELECT 1
   FROM public.forum_members
  WHERE ((forum_members.forum_id = forum_posts.forum_id) AND (forum_members.user_id = auth.uid()))))));


--
-- Name: forums Forum owners can delete their forums; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Forum owners can delete their forums" ON public.forums FOR DELETE USING ((EXISTS ( SELECT 1
   FROM public.forum_members
  WHERE ((forum_members.forum_id = forums.id) AND (forum_members.user_id = auth.uid()) AND (forum_members.role = 'owner'::text)))));


--
-- Name: forums Forum owners can update their forums; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Forum owners can update their forums" ON public.forums FOR UPDATE USING ((EXISTS ( SELECT 1
   FROM public.forum_members
  WHERE ((forum_members.forum_id = forums.id) AND (forum_members.user_id = auth.uid()) AND (forum_members.role = 'owner'::text)))));


--
-- Name: group_members Group creators can add members; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Group creators can add members" ON public.group_members FOR INSERT WITH CHECK ((EXISTS ( SELECT 1
   FROM public.chat_groups
  WHERE ((chat_groups.id = group_members.group_id) AND (chat_groups.created_by = auth.uid())))));


--
-- Name: chat_groups Group creators can delete groups; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Group creators can delete groups" ON public.chat_groups FOR DELETE USING ((auth.uid() = created_by));


--
-- Name: chat_groups Group creators can update groups; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Group creators can update groups" ON public.chat_groups FOR UPDATE USING ((auth.uid() = created_by));


--
-- Name: groups Group owners and admins can update groups; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Group owners and admins can update groups" ON public.groups FOR UPDATE USING ((EXISTS ( SELECT 1
   FROM public.group_members
  WHERE ((group_members.group_id = group_members.id) AND (group_members.user_id = auth.uid()) AND (group_members.role = ANY (ARRAY['owner'::text, 'admin'::text]))))));


--
-- Name: groups Group owners can delete groups; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Group owners can delete groups" ON public.groups FOR DELETE USING ((creator_id = auth.uid()));


--
-- Name: conference_rooms Hosts can delete their conference rooms; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Hosts can delete their conference rooms" ON public.conference_rooms FOR DELETE USING ((auth.uid() = host_id));


--
-- Name: conference_rooms Hosts can update their conference rooms; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Hosts can update their conference rooms" ON public.conference_rooms FOR UPDATE USING ((auth.uid() = host_id));


--
-- Name: instructors Instructors can update their own profile; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Instructors can update their own profile" ON public.instructors FOR UPDATE USING ((auth.uid() = user_id));


--
-- Name: bookings Instructors can view their assigned bookings; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Instructors can view their assigned bookings" ON public.bookings FOR SELECT TO authenticated USING ((EXISTS ( SELECT 1
   FROM public.instructors
  WHERE ((instructors.id = bookings.instructor_id) AND (instructors.user_id = auth.uid())))));


--
-- Name: group_post_comments Members can create comments; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Members can create comments" ON public.group_post_comments FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: group_posts Members can create posts; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Members can create posts" ON public.group_posts FOR INSERT WITH CHECK (((auth.uid() = user_id) AND (EXISTS ( SELECT 1
   FROM public.group_members
  WHERE ((group_members.group_id = group_posts.group_id) AND (group_members.user_id = auth.uid()))))));


--
-- Name: group_post_reactions Members can create reactions; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Members can create reactions" ON public.group_post_reactions FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: group_members Members can leave groups; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Members can leave groups" ON public.group_members FOR DELETE USING (((user_id = auth.uid()) OR (EXISTS ( SELECT 1
   FROM public.group_members group_members_1
  WHERE ((group_members_1.group_id = group_members_1.group_id) AND (group_members_1.user_id = auth.uid()) AND (group_members_1.role = ANY (ARRAY['owner'::text, 'admin'::text])))))));


--
-- Name: group_post_comments Members can view comments; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Members can view comments" ON public.group_post_comments FOR SELECT USING ((EXISTS ( SELECT 1
   FROM (public.group_posts gp
     JOIN public.group_members gm ON ((gp.group_id = gm.group_id)))
  WHERE ((gp.id = group_post_comments.post_id) AND (gm.user_id = auth.uid())))));


--
-- Name: group_members Members can view group members; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Members can view group members" ON public.group_members FOR SELECT USING ((EXISTS ( SELECT 1
   FROM public.groups
  WHERE ((groups.id = group_members.group_id) AND ((groups.visibility = 'public'::text) OR (groups.id IN ( SELECT group_members_1.group_id
           FROM public.group_members group_members_1
          WHERE (group_members_1.user_id = auth.uid()))))))));


--
-- Name: group_posts Members can view group posts; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Members can view group posts" ON public.group_posts FOR SELECT USING (((EXISTS ( SELECT 1
   FROM public.group_members
  WHERE ((group_members.group_id = group_posts.group_id) AND (group_members.user_id = auth.uid())))) OR (EXISTS ( SELECT 1
   FROM public.groups
  WHERE ((groups.id = group_posts.group_id) AND (groups.visibility = 'public'::text))))));


--
-- Name: group_post_reactions Members can view reactions; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Members can view reactions" ON public.group_post_reactions FOR SELECT USING ((EXISTS ( SELECT 1
   FROM (public.group_posts gp
     JOIN public.group_members gm ON ((gp.group_id = gm.group_id)))
  WHERE ((gp.id = group_post_reactions.post_id) AND (gm.user_id = auth.uid())))));


--
-- Name: forum_members Moderators can manage members; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Moderators can manage members" ON public.forum_members FOR UPDATE USING ((EXISTS ( SELECT 1
   FROM public.forum_members fm
  WHERE ((fm.forum_id = forum_members.forum_id) AND (fm.user_id = auth.uid()) AND (fm.role = ANY (ARRAY['owner'::text, 'moderator'::text]))))));


--
-- Name: chat_reports Moderators can update reports; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Moderators can update reports" ON public.chat_reports FOR UPDATE USING (public.has_role(auth.uid(), 'admin'::public.app_role));


--
-- Name: chat_reports Moderators can view all reports; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Moderators can view all reports" ON public.chat_reports FOR SELECT USING (public.has_role(auth.uid(), 'admin'::public.app_role));


--
-- Name: office_members Office admins can add members; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Office admins can add members" ON public.office_members FOR INSERT WITH CHECK (((EXISTS ( SELECT 1
   FROM (public.office_members om
     JOIN public.offices o ON ((o.id = om.office_id)))
  WHERE ((om.office_id = office_members.office_id) AND (om.is_admin = true) AND (EXISTS ( SELECT 1
           FROM public.professionals p
          WHERE ((p.id = om.professional_id) AND (p.user_id = auth.uid()))))))) OR (EXISTS ( SELECT 1
   FROM public.offices o
  WHERE ((o.id = office_members.office_id) AND (o.user_id = auth.uid()))))));


--
-- Name: office_members Office admins can remove members; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Office admins can remove members" ON public.office_members FOR DELETE USING (((EXISTS ( SELECT 1
   FROM (public.office_members om
     JOIN public.offices o ON ((o.id = om.office_id)))
  WHERE ((om.office_id = office_members.office_id) AND (om.is_admin = true) AND (EXISTS ( SELECT 1
           FROM public.professionals p
          WHERE ((p.id = om.professional_id) AND (p.user_id = auth.uid()))))))) OR (EXISTS ( SELECT 1
   FROM public.offices o
  WHERE ((o.id = office_members.office_id) AND (o.user_id = auth.uid()))))));


--
-- Name: office_members Office admins can update members; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Office admins can update members" ON public.office_members FOR UPDATE USING (((EXISTS ( SELECT 1
   FROM (public.office_members om
     JOIN public.offices o ON ((o.id = om.office_id)))
  WHERE ((om.office_id = office_members.office_id) AND (om.is_admin = true) AND (EXISTS ( SELECT 1
           FROM public.professionals p
          WHERE ((p.id = om.professional_id) AND (p.user_id = auth.uid()))))))) OR (EXISTS ( SELECT 1
   FROM public.offices o
  WHERE ((o.id = office_members.office_id) AND (o.user_id = auth.uid()))))));


--
-- Name: offices Office owners can update their office; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Office owners can update their office" ON public.offices FOR UPDATE USING ((auth.uid() = user_id));


--
-- Name: partnership_messages Partners can send messages; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Partners can send messages" ON public.partnership_messages FOR INSERT WITH CHECK (((auth.uid() = sender_id) AND (EXISTS ( SELECT 1
   FROM public.accountability_partnerships
  WHERE ((accountability_partnerships.id = partnership_messages.partnership_id) AND ((accountability_partnerships.user_id_1 = auth.uid()) OR (accountability_partnerships.user_id_2 = auth.uid())))))));


--
-- Name: partnership_messages Partners can view messages; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Partners can view messages" ON public.partnership_messages FOR SELECT USING ((EXISTS ( SELECT 1
   FROM public.accountability_partnerships
  WHERE ((accountability_partnerships.id = partnership_messages.partnership_id) AND ((accountability_partnerships.user_id_1 = auth.uid()) OR (accountability_partnerships.user_id_2 = auth.uid()))))));


--
-- Name: devotional_progress Partners can view shared progress; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Partners can view shared progress" ON public.devotional_progress FOR SELECT USING ((EXISTS ( SELECT 1
   FROM public.accountability_partnerships
  WHERE (((accountability_partnerships.user_id_1 = auth.uid()) OR (accountability_partnerships.user_id_2 = auth.uid())) AND ((accountability_partnerships.user_id_1 = devotional_progress.user_id) OR (accountability_partnerships.user_id_2 = devotional_progress.user_id)) AND (accountability_partnerships.share_progress = true)))));


--
-- Name: pet_profiles Pet profiles are viewable by authenticated users; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Pet profiles are viewable by authenticated users" ON public.pet_profiles FOR SELECT USING ((auth.role() = 'authenticated'::text));


--
-- Name: playlist_items Playlist owners can add items; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Playlist owners can add items" ON public.playlist_items FOR INSERT WITH CHECK ((EXISTS ( SELECT 1
   FROM public.video_playlists
  WHERE ((video_playlists.id = playlist_items.playlist_id) AND (video_playlists.user_id = auth.uid())))));


--
-- Name: playlist_items Playlist owners can remove items; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Playlist owners can remove items" ON public.playlist_items FOR DELETE USING ((EXISTS ( SELECT 1
   FROM public.video_playlists
  WHERE ((video_playlists.id = playlist_items.playlist_id) AND (video_playlists.user_id = auth.uid())))));


--
-- Name: poll_options Poll creators can manage options; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Poll creators can manage options" ON public.poll_options USING ((EXISTS ( SELECT 1
   FROM public.polls
  WHERE ((polls.id = poll_options.poll_id) AND (polls.user_id = auth.uid())))));


--
-- Name: group_posts Post authors and moderators can delete posts; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Post authors and moderators can delete posts" ON public.group_posts FOR DELETE USING (((user_id = auth.uid()) OR (EXISTS ( SELECT 1
   FROM public.group_members
  WHERE ((group_members.group_id = group_posts.group_id) AND (group_members.user_id = auth.uid()) AND (group_members.role = ANY (ARRAY['owner'::text, 'admin'::text, 'moderator'::text])))))));


--
-- Name: group_posts Post authors and moderators can update posts; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Post authors and moderators can update posts" ON public.group_posts FOR UPDATE USING (((user_id = auth.uid()) OR (EXISTS ( SELECT 1
   FROM public.group_members
  WHERE ((group_members.group_id = group_posts.group_id) AND (group_members.user_id = auth.uid()) AND (group_members.role = ANY (ARRAY['owner'::text, 'admin'::text, 'moderator'::text])))))));


--
-- Name: products Products are viewable by everyone; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Products are viewable by everyone" ON public.products FOR SELECT USING (true);


--
-- Name: services Professionals can create their own services; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Professionals can create their own services" ON public.services FOR INSERT WITH CHECK ((EXISTS ( SELECT 1
   FROM public.professionals
  WHERE ((professionals.id = services.professional_id) AND (professionals.user_id = auth.uid())))));


--
-- Name: services Professionals can delete their own services; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Professionals can delete their own services" ON public.services FOR DELETE USING ((EXISTS ( SELECT 1
   FROM public.professionals
  WHERE ((professionals.id = services.professional_id) AND (professionals.user_id = auth.uid())))));


--
-- Name: services Professionals can update their own services; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Professionals can update their own services" ON public.services FOR UPDATE USING ((EXISTS ( SELECT 1
   FROM public.professionals
  WHERE ((professionals.id = services.professional_id) AND (professionals.user_id = auth.uid())))));


--
-- Name: soulconnect_endorsements Profile owners can manage endorsements; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Profile owners can manage endorsements" ON public.soulconnect_endorsements USING ((EXISTS ( SELECT 1
   FROM public.soulconnect_profiles
  WHERE ((soulconnect_profiles.id = soulconnect_endorsements.profile_id) AND (soulconnect_profiles.user_id = auth.uid())))));


--
-- Name: news_submissions Published submissions viewable by all; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Published submissions viewable by all" ON public.news_submissions FOR SELECT USING (((status = 'published'::text) AND ((visibility = 'public'::text) OR ((visibility = 'jn_community'::text) AND (auth.role() = 'authenticated'::text)))));


--
-- Name: soulconnect_prayer_requests Recipients can update prayer requests; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Recipients can update prayer requests" ON public.soulconnect_prayer_requests FOR UPDATE USING ((auth.uid() = recipient_id));


--
-- Name: direct_messages Recipients can update read status; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Recipients can update read status" ON public.direct_messages FOR UPDATE USING ((auth.uid() = recipient_id));


--
-- Name: resource_permissions Resource owners can manage permissions; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Resource owners can manage permissions" ON public.resource_permissions USING ((auth.uid() = granted_by));


--
-- Name: ad_impressions Service role can insert impressions; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Service role can insert impressions" ON public.ad_impressions FOR INSERT TO service_role WITH CHECK (true);


--
-- Name: user_badges System can award badges; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "System can award badges" ON public.user_badges FOR INSERT WITH CHECK (true);


--
-- Name: burnout_assessments System can create burnout assessments; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "System can create burnout assessments" ON public.burnout_assessments FOR INSERT WITH CHECK (true);


--
-- Name: experience_logs System can create experience logs; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "System can create experience logs" ON public.experience_logs FOR INSERT WITH CHECK (true);


--
-- Name: ai_nudges System can create nudges; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "System can create nudges" ON public.ai_nudges FOR INSERT WITH CHECK (true);


--
-- Name: crisis_events System can insert crisis events; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "System can insert crisis events" ON public.crisis_events FOR INSERT WITH CHECK (true);


--
-- Name: emotional_events System can insert emotional events; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "System can insert emotional events" ON public.emotional_events FOR INSERT WITH CHECK (true);


--
-- Name: article_views System can insert views; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "System can insert views" ON public.article_views FOR INSERT WITH CHECK (true);


--
-- Name: event_rsvps Users can RSVP to events; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can RSVP to events" ON public.event_rsvps FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: poll_votes Users can change their votes; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can change their votes" ON public.poll_votes FOR DELETE USING ((auth.uid() = user_id));


--
-- Name: advertisers Users can create advertiser profiles; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create advertiser profiles" ON public.advertisers FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: articles Users can create articles; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create articles" ON public.articles FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: bookings Users can create bookings; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create bookings" ON public.bookings FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: donation_campaigns Users can create campaigns; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create campaigns" ON public.donation_campaigns FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: article_comments Users can create comments; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create comments" ON public.article_comments FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: video_comments Users can create comments; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create comments" ON public.video_comments FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: post_comments Users can create comments on visible posts; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create comments on visible posts" ON public.post_comments FOR INSERT WITH CHECK (((auth.uid() = user_id) AND (EXISTS ( SELECT 1
   FROM public.social_posts
  WHERE ((social_posts.id = post_comments.post_id) AND ((social_posts.visibility = 'public'::text) OR (social_posts.user_id = auth.uid()) OR ((social_posts.visibility = 'connections'::text) AND (EXISTS ( SELECT 1
           FROM public.connections
          WHERE (((connections.follower_id = auth.uid()) AND (connections.following_id = social_posts.user_id) AND (connections.status = 'accepted'::text)) OR ((connections.following_id = auth.uid()) AND (connections.follower_id = social_posts.user_id) AND (connections.status = 'accepted'::text))))))))))));


--
-- Name: community_posts Users can create community posts; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create community posts" ON public.community_posts FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: conference_rooms Users can create conference rooms; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create conference rooms" ON public.conference_rooms FOR INSERT WITH CHECK ((auth.uid() = host_id));


--
-- Name: connections Users can create connections; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create connections" ON public.connections FOR INSERT WITH CHECK ((auth.uid() = follower_id));


--
-- Name: ai_conversations Users can create conversations; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create conversations" ON public.ai_conversations FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: soulconnect_conversations Users can create conversations for their matches; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create conversations for their matches" ON public.soulconnect_conversations FOR INSERT WITH CHECK ((EXISTS ( SELECT 1
   FROM public.soulconnect_matches
  WHERE ((soulconnect_matches.id = soulconnect_conversations.match_id) AND ((soulconnect_matches.user_id = auth.uid()) OR (soulconnect_matches.matched_user_id = auth.uid())) AND (soulconnect_matches.status = 'accepted'::text)))));


--
-- Name: donations Users can create donations; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create donations" ON public.donations FOR INSERT WITH CHECK ((auth.uid() = donor_id));


--
-- Name: emails Users can create emails in their account; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create emails in their account" ON public.emails FOR INSERT WITH CHECK ((EXISTS ( SELECT 1
   FROM public.email_accounts
  WHERE ((email_accounts.id = emails.account_id) AND (email_accounts.user_id = auth.uid())))));


--
-- Name: endorsements Users can create endorsements; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create endorsements" ON public.endorsements FOR INSERT WITH CHECK (((auth.uid() = endorser_id) AND (endorser_id <> endorsed_id)));


--
-- Name: events Users can create events; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create events" ON public.events FOR INSERT WITH CHECK ((auth.uid() = creator_id));


--
-- Name: forums Users can create forums; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create forums" ON public.forums FOR INSERT WITH CHECK ((auth.uid() = created_by));


--
-- Name: chat_groups Users can create groups; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create groups" ON public.chat_groups FOR INSERT WITH CHECK ((auth.uid() = created_by));


--
-- Name: instructors Users can create instructor profile; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create instructor profile" ON public.instructors FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: job_applications Users can create job applications; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create job applications" ON public.job_applications FOR INSERT WITH CHECK ((auth.uid() = applicant_id));


--
-- Name: marketplace_listings Users can create listings; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create listings" ON public.marketplace_listings FOR INSERT WITH CHECK ((auth.uid() = seller_id));


--
-- Name: instructor_matches Users can create matches; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create matches" ON public.instructor_matches FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: soulconnect_matches Users can create matches; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create matches" ON public.soulconnect_matches FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: offices Users can create offices; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create offices" ON public.offices FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: accountability_partnerships Users can create partnerships; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create partnerships" ON public.accountability_partnerships FOR INSERT WITH CHECK ((auth.uid() = user_id_1));


--
-- Name: pet_profiles Users can create pet profiles; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create pet profiles" ON public.pet_profiles FOR INSERT WITH CHECK ((auth.uid() = owner_id));


--
-- Name: video_playlists Users can create playlists; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create playlists" ON public.video_playlists FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: pledges Users can create pledges; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create pledges" ON public.pledges FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: polls Users can create polls; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create polls" ON public.polls FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: soulconnect_prayer_requests Users can create prayer requests; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create prayer requests" ON public.soulconnect_prayer_requests FOR INSERT WITH CHECK ((auth.uid() = requester_id));


--
-- Name: post_reactions Users can create reactions; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create reactions" ON public.post_reactions FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: chat_reports Users can create reports; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create reports" ON public.chat_reports FOR INSERT WITH CHECK ((auth.uid() = reporter_id));


--
-- Name: marketplace_reviews Users can create reviews; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create reviews" ON public.marketplace_reviews FOR INSERT WITH CHECK ((auth.uid() = reviewer_id));


--
-- Name: event_reviews Users can create reviews for events they attended; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create reviews for events they attended" ON public.event_reviews FOR INSERT WITH CHECK (((auth.uid() = reviewer_id) AND (EXISTS ( SELECT 1
   FROM public.event_rsvps
  WHERE ((event_rsvps.event_id = event_reviews.event_id) AND (event_rsvps.user_id = auth.uid()) AND (event_rsvps.status = 'going'::text))))));


--
-- Name: content_series Users can create series; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create series" ON public.content_series FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: chat_sessions Users can create sessions; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create sessions" ON public.chat_sessions FOR INSERT WITH CHECK (((auth.uid() = user1_id) OR (auth.uid() = user2_id)));


--
-- Name: user_levels Users can create their level entry; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create their level entry" ON public.user_levels FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: work_life_balance_selections Users can create their own WLB selections; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create their own WLB selections" ON public.work_life_balance_selections FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: category_selections Users can create their own category selections; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create their own category selections" ON public.category_selections FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: video_channels Users can create their own channel; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create their own channel" ON public.video_channels FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: user_practice_completions Users can create their own completions; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create their own completions" ON public.user_practice_completions FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: documents Users can create their own documents; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create their own documents" ON public.documents FOR INSERT WITH CHECK ((auth.uid() = owner_id));


--
-- Name: email_accounts Users can create their own email account; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create their own email account" ON public.email_accounts FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: drive_files Users can create their own files; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create their own files" ON public.drive_files FOR INSERT WITH CHECK ((auth.uid() = owner_id));


--
-- Name: folders Users can create their own folders; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create their own folders" ON public.folders FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: bible_notes Users can create their own notes; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create their own notes" ON public.bible_notes FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: social_posts Users can create their own posts; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create their own posts" ON public.social_posts FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: matching_preferences Users can create their own preferences; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create their own preferences" ON public.matching_preferences FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: presentations Users can create their own presentations; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create their own presentations" ON public.presentations FOR INSERT WITH CHECK ((auth.uid() = owner_id));


--
-- Name: professional_profiles Users can create their own professional profile; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create their own professional profile" ON public.professional_profiles FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: professionals Users can create their own professional profile; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create their own professional profile" ON public.professionals FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: profiles Users can create their own profile; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create their own profile" ON public.profiles FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: soulconnect_profiles Users can create their own profile; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create their own profile" ON public.soulconnect_profiles FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: user_relationships Users can create their own relationships; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create their own relationships" ON public.user_relationships FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: spreadsheets Users can create their own spreadsheets; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create their own spreadsheets" ON public.spreadsheets FOR INSERT WITH CHECK ((auth.uid() = owner_id));


--
-- Name: message_threads Users can create threads; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can create threads" ON public.message_threads FOR INSERT WITH CHECK (((auth.uid() = participant1_id) OR (auth.uid() = participant2_id)));


--
-- Name: emails Users can delete emails in their account; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can delete emails in their account" ON public.emails FOR DELETE USING ((EXISTS ( SELECT 1
   FROM public.email_accounts
  WHERE ((email_accounts.id = emails.account_id) AND (email_accounts.user_id = auth.uid())))));


--
-- Name: polls Users can delete own polls; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can delete own polls" ON public.polls FOR DELETE USING ((auth.uid() = user_id));


--
-- Name: forum_posts Users can delete own posts; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can delete own posts" ON public.forum_posts FOR DELETE USING ((auth.uid() = user_id));


--
-- Name: event_rsvps Users can delete their own RSVPs; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can delete their own RSVPs" ON public.event_rsvps FOR DELETE USING ((auth.uid() = user_id));


--
-- Name: articles Users can delete their own articles; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can delete their own articles" ON public.articles FOR DELETE USING ((auth.uid() = user_id));


--
-- Name: donation_campaigns Users can delete their own campaigns; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can delete their own campaigns" ON public.donation_campaigns FOR DELETE USING ((auth.uid() = user_id));


--
-- Name: cart_items Users can delete their own cart items; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can delete their own cart items" ON public.cart_items FOR DELETE USING ((auth.uid() = user_id));


--
-- Name: article_comments Users can delete their own comments; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can delete their own comments" ON public.article_comments FOR DELETE USING ((auth.uid() = user_id));


--
-- Name: post_comments Users can delete their own comments; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can delete their own comments" ON public.post_comments FOR DELETE USING ((auth.uid() = user_id));


--
-- Name: video_comments Users can delete their own comments; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can delete their own comments" ON public.video_comments FOR DELETE USING ((auth.uid() = user_id));


--
-- Name: user_practice_completions Users can delete their own completions; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can delete their own completions" ON public.user_practice_completions FOR DELETE USING ((auth.uid() = user_id));


--
-- Name: connections Users can delete their own connections; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can delete their own connections" ON public.connections FOR DELETE USING ((auth.uid() = follower_id));


--
-- Name: documents Users can delete their own documents; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can delete their own documents" ON public.documents FOR DELETE USING ((auth.uid() = owner_id));


--
-- Name: endorsements Users can delete their own endorsements; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can delete their own endorsements" ON public.endorsements FOR DELETE USING ((auth.uid() = endorser_id));


--
-- Name: drive_files Users can delete their own files; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can delete their own files" ON public.drive_files FOR DELETE USING ((auth.uid() = owner_id));


--
-- Name: folders Users can delete their own folders; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can delete their own folders" ON public.folders FOR DELETE USING ((auth.uid() = user_id));


--
-- Name: marketplace_listings Users can delete their own listings; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can delete their own listings" ON public.marketplace_listings FOR DELETE USING ((auth.uid() = seller_id));


--
-- Name: media_library Users can delete their own media; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can delete their own media" ON public.media_library FOR DELETE USING ((auth.uid() = user_id));


--
-- Name: messages Users can delete their own messages; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can delete their own messages" ON public.messages FOR DELETE USING ((auth.uid() = sender_id));


--
-- Name: bible_notes Users can delete their own notes; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can delete their own notes" ON public.bible_notes FOR DELETE USING ((auth.uid() = user_id));


--
-- Name: video_playlists Users can delete their own playlists; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can delete their own playlists" ON public.video_playlists FOR DELETE USING ((auth.uid() = user_id));


--
-- Name: community_posts Users can delete their own posts; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can delete their own posts" ON public.community_posts FOR DELETE USING ((auth.uid() = user_id));


--
-- Name: social_posts Users can delete their own posts; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can delete their own posts" ON public.social_posts FOR DELETE USING ((auth.uid() = user_id));


--
-- Name: presentations Users can delete their own presentations; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can delete their own presentations" ON public.presentations FOR DELETE USING ((auth.uid() = owner_id));


--
-- Name: profiles Users can delete their own profile; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can delete their own profile" ON public.profiles FOR DELETE USING ((auth.uid() = user_id));


--
-- Name: soulconnect_profiles Users can delete their own profile; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can delete their own profile" ON public.soulconnect_profiles FOR DELETE USING ((auth.uid() = user_id));


--
-- Name: group_post_reactions Users can delete their own reactions; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can delete their own reactions" ON public.group_post_reactions FOR DELETE USING ((auth.uid() = user_id));


--
-- Name: post_reactions Users can delete their own reactions; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can delete their own reactions" ON public.post_reactions FOR DELETE USING ((auth.uid() = user_id));


--
-- Name: user_relationships Users can delete their own relationships; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can delete their own relationships" ON public.user_relationships FOR DELETE USING ((auth.uid() = user_id));


--
-- Name: content_series Users can delete their own series; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can delete their own series" ON public.content_series FOR DELETE USING ((auth.uid() = user_id));


--
-- Name: post_shares Users can delete their own shares; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can delete their own shares" ON public.post_shares FOR DELETE USING ((auth.uid() = user_id));


--
-- Name: spreadsheets Users can delete their own spreadsheets; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can delete their own spreadsheets" ON public.spreadsheets FOR DELETE USING ((auth.uid() = owner_id));


--
-- Name: accountability_partnerships Users can delete their partnerships; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can delete their partnerships" ON public.accountability_partnerships FOR DELETE USING (((auth.uid() = user_id_1) OR (auth.uid() = user_id_2)));


--
-- Name: pet_profiles Users can delete their pet profiles; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can delete their pet profiles" ON public.pet_profiles FOR DELETE USING ((auth.uid() = owner_id));


--
-- Name: calls Users can initiate calls; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can initiate calls" ON public.calls FOR INSERT WITH CHECK ((auth.uid() = initiator_id));


--
-- Name: ai_check_ins Users can insert own check-ins; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can insert own check-ins" ON public.ai_check_ins FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: listen_in_settings Users can insert own settings; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can insert own settings" ON public.listen_in_settings FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: user_states Users can insert own state; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can insert own state" ON public.user_states FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: id_verifications Users can insert their own ID verifications; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can insert their own ID verifications" ON public.id_verifications FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: cart_items Users can insert their own cart items; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can insert their own cart items" ON public.cart_items FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: user_roles Users can insert their own roles during registration; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can insert their own roles during registration" ON public.user_roles FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: forum_members Users can join forums; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can join forums" ON public.forum_members FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: forum_members Users can leave forums; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can leave forums" ON public.forum_members FOR DELETE USING ((auth.uid() = user_id));


--
-- Name: group_members Users can leave groups; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can leave groups" ON public.group_members FOR DELETE USING ((auth.uid() = user_id));


--
-- Name: article_likes Users can like articles; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can like articles" ON public.article_likes FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: video_likes Users can like videos; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can like videos" ON public.video_likes FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: blocked_users Users can manage their own blocks; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can manage their own blocks" ON public.blocked_users USING ((auth.uid() = blocker_id));


--
-- Name: calendar_integrations Users can manage their own calendar integration; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can manage their own calendar integration" ON public.calendar_integrations USING ((auth.uid() = user_id));


--
-- Name: platform_connections Users can manage their own connections; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can manage their own connections" ON public.platform_connections USING ((auth.uid() = user_id));


--
-- Name: content_preferences Users can manage their own content preferences; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can manage their own content preferences" ON public.content_preferences USING ((auth.uid() = user_id));


--
-- Name: user_habits_goals Users can manage their own goals; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can manage their own goals" ON public.user_habits_goals USING ((auth.uid() = user_id));


--
-- Name: user_interests Users can manage their own interests; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can manage their own interests" ON public.user_interests USING ((auth.uid() = user_id));


--
-- Name: devotional_progress Users can manage their own progress; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can manage their own progress" ON public.devotional_progress USING ((auth.uid() = user_id));


--
-- Name: channel_subscriptions Users can manage their own subscriptions; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can manage their own subscriptions" ON public.channel_subscriptions FOR UPDATE USING ((auth.uid() = subscriber_id));


--
-- Name: forum_post_reactions Users can react to posts; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can react to posts" ON public.forum_post_reactions FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: video_likes Users can remove their own likes; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can remove their own likes" ON public.video_likes FOR DELETE USING ((auth.uid() = user_id));


--
-- Name: forum_post_reactions Users can remove their reactions; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can remove their reactions" ON public.forum_post_reactions FOR DELETE USING ((auth.uid() = user_id));


--
-- Name: saved_content Users can save content; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can save content" ON public.saved_content FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: stream_chats Users can send chat messages; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can send chat messages" ON public.stream_chats FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: direct_messages Users can send messages; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can send messages" ON public.direct_messages FOR INSERT WITH CHECK ((auth.uid() = sender_id));


--
-- Name: messages Users can send messages; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can send messages" ON public.messages FOR INSERT WITH CHECK ((auth.uid() = sender_id));


--
-- Name: soulconnect_messages Users can send messages in their conversations; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can send messages in their conversations" ON public.soulconnect_messages FOR INSERT WITH CHECK (((auth.uid() = sender_id) AND (EXISTS ( SELECT 1
   FROM (public.soulconnect_conversations c
     JOIN public.soulconnect_matches m ON ((c.match_id = m.id)))
  WHERE ((c.id = soulconnect_messages.conversation_id) AND ((m.user_id = auth.uid()) OR (m.matched_user_id = auth.uid())) AND (m.status = 'accepted'::text))))));


--
-- Name: chat_messages Users can send messages in their sessions; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can send messages in their sessions" ON public.chat_messages FOR INSERT WITH CHECK (((auth.uid() = sender_id) AND (EXISTS ( SELECT 1
   FROM public.chat_sessions
  WHERE ((chat_sessions.id = chat_messages.session_id) AND ((chat_sessions.user1_id = auth.uid()) OR (chat_sessions.user2_id = auth.uid())) AND (chat_sessions.is_active = true))))));


--
-- Name: post_shares Users can share posts; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can share posts" ON public.post_shares FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: channel_subscriptions Users can subscribe to channels; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can subscribe to channels" ON public.channel_subscriptions FOR INSERT WITH CHECK ((auth.uid() = subscriber_id));


--
-- Name: ad_clicks Users can track ad clicks; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can track ad clicks" ON public.ad_clicks FOR INSERT TO authenticated WITH CHECK (true);


--
-- Name: ad_views Users can track ad views; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can track ad views" ON public.ad_views FOR INSERT TO authenticated WITH CHECK (true);


--
-- Name: article_likes Users can unlike articles; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can unlike articles" ON public.article_likes FOR DELETE USING ((auth.uid() = user_id));


--
-- Name: saved_content Users can unsave content; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can unsave content" ON public.saved_content FOR DELETE USING ((auth.uid() = user_id));


--
-- Name: channel_subscriptions Users can unsubscribe; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can unsubscribe" ON public.channel_subscriptions FOR DELETE USING ((auth.uid() = subscriber_id));


--
-- Name: documents Users can update documents they own or have edit permission; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can update documents they own or have edit permission" ON public.documents FOR UPDATE USING (((auth.uid() = owner_id) OR (EXISTS ( SELECT 1
   FROM public.resource_permissions
  WHERE ((resource_permissions.resource_id = documents.id) AND (resource_permissions.resource_type = 'document'::public.document_type) AND (resource_permissions.user_id = auth.uid()) AND (resource_permissions.permission_level = ANY (ARRAY['edit'::public.permission_level, 'owner'::public.permission_level])))))));


--
-- Name: emails Users can update emails in their account; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can update emails in their account" ON public.emails FOR UPDATE USING ((EXISTS ( SELECT 1
   FROM public.email_accounts
  WHERE ((email_accounts.id = emails.account_id) AND (email_accounts.user_id = auth.uid())))));


--
-- Name: emotional_events Users can update intervention responses; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can update intervention responses" ON public.emotional_events FOR UPDATE USING ((auth.uid() = user_id));


--
-- Name: polls Users can update own polls; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can update own polls" ON public.polls FOR UPDATE USING ((auth.uid() = user_id));


--
-- Name: forum_posts Users can update own posts; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can update own posts" ON public.forum_posts FOR UPDATE USING ((auth.uid() = user_id));


--
-- Name: listen_in_settings Users can update own settings; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can update own settings" ON public.listen_in_settings FOR UPDATE USING ((auth.uid() = user_id));


--
-- Name: user_states Users can update own state; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can update own state" ON public.user_states FOR UPDATE USING ((auth.uid() = user_id));


--
-- Name: presentations Users can update presentations they own or have edit permission; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can update presentations they own or have edit permission" ON public.presentations FOR UPDATE USING (((auth.uid() = owner_id) OR (EXISTS ( SELECT 1
   FROM public.resource_permissions
  WHERE ((resource_permissions.resource_id = presentations.id) AND (resource_permissions.resource_type = 'presentation'::public.document_type) AND (resource_permissions.user_id = auth.uid()) AND (resource_permissions.permission_level = ANY (ARRAY['edit'::public.permission_level, 'owner'::public.permission_level])))))));


--
-- Name: spreadsheets Users can update spreadsheets they own or have edit permission; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can update spreadsheets they own or have edit permission" ON public.spreadsheets FOR UPDATE USING (((auth.uid() = owner_id) OR (EXISTS ( SELECT 1
   FROM public.resource_permissions
  WHERE ((resource_permissions.resource_id = spreadsheets.id) AND (resource_permissions.resource_type = 'spreadsheet'::public.document_type) AND (resource_permissions.user_id = auth.uid()) AND (resource_permissions.permission_level = ANY (ARRAY['edit'::public.permission_level, 'owner'::public.permission_level])))))));


--
-- Name: soulconnect_matches Users can update their matches; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can update their matches" ON public.soulconnect_matches FOR UPDATE USING (((auth.uid() = user_id) OR (auth.uid() = matched_user_id)));


--
-- Name: event_rsvps Users can update their own RSVPs; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can update their own RSVPs" ON public.event_rsvps FOR UPDATE USING ((auth.uid() = user_id));


--
-- Name: advertisers Users can update their own advertiser profile; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can update their own advertiser profile" ON public.advertisers FOR UPDATE USING ((auth.uid() = user_id));


--
-- Name: job_applications Users can update their own applications; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can update their own applications" ON public.job_applications FOR UPDATE USING ((auth.uid() = applicant_id));


--
-- Name: articles Users can update their own articles; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can update their own articles" ON public.articles FOR UPDATE USING ((auth.uid() = user_id));


--
-- Name: burnout_assessments Users can update their own assessments; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can update their own assessments" ON public.burnout_assessments FOR UPDATE USING ((auth.uid() = user_id));


--
-- Name: donation_campaigns Users can update their own campaigns; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can update their own campaigns" ON public.donation_campaigns FOR UPDATE USING ((auth.uid() = user_id));


--
-- Name: cart_items Users can update their own cart items; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can update their own cart items" ON public.cart_items FOR UPDATE USING ((auth.uid() = user_id));


--
-- Name: video_channels Users can update their own channel; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can update their own channel" ON public.video_channels FOR UPDATE USING ((auth.uid() = user_id));


--
-- Name: article_comments Users can update their own comments; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can update their own comments" ON public.article_comments FOR UPDATE USING ((auth.uid() = user_id));


--
-- Name: post_comments Users can update their own comments; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can update their own comments" ON public.post_comments FOR UPDATE USING ((auth.uid() = user_id));


--
-- Name: video_comments Users can update their own comments; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can update their own comments" ON public.video_comments FOR UPDATE USING ((auth.uid() = user_id));


--
-- Name: connections Users can update their own connections; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can update their own connections" ON public.connections FOR UPDATE USING (((auth.uid() = follower_id) OR (auth.uid() = following_id)));


--
-- Name: ai_conversations Users can update their own conversations; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can update their own conversations" ON public.ai_conversations FOR UPDATE USING ((auth.uid() = user_id));


--
-- Name: email_accounts Users can update their own email account; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can update their own email account" ON public.email_accounts FOR UPDATE USING ((auth.uid() = user_id));


--
-- Name: drive_files Users can update their own files; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can update their own files" ON public.drive_files FOR UPDATE USING ((auth.uid() = owner_id));


--
-- Name: folders Users can update their own folders; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can update their own folders" ON public.folders FOR UPDATE USING ((auth.uid() = user_id));


--
-- Name: user_levels Users can update their own level; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can update their own level" ON public.user_levels FOR UPDATE USING ((auth.uid() = user_id));


--
-- Name: marketplace_listings Users can update their own listings; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can update their own listings" ON public.marketplace_listings FOR UPDATE USING ((auth.uid() = seller_id));


--
-- Name: media_library Users can update their own media; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can update their own media" ON public.media_library FOR UPDATE USING ((auth.uid() = user_id));


--
-- Name: messages Users can update their own messages; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can update their own messages" ON public.messages FOR UPDATE USING ((auth.uid() = sender_id));


--
-- Name: bible_notes Users can update their own notes; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can update their own notes" ON public.bible_notes FOR UPDATE USING ((auth.uid() = user_id));


--
-- Name: ai_nudges Users can update their own nudges; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can update their own nudges" ON public.ai_nudges FOR UPDATE USING ((auth.uid() = user_id));


--
-- Name: video_playlists Users can update their own playlists; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can update their own playlists" ON public.video_playlists FOR UPDATE USING ((auth.uid() = user_id));


--
-- Name: community_posts Users can update their own posts; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can update their own posts" ON public.community_posts FOR UPDATE USING ((auth.uid() = user_id));


--
-- Name: social_posts Users can update their own posts; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can update their own posts" ON public.social_posts FOR UPDATE USING ((auth.uid() = user_id));


--
-- Name: matching_preferences Users can update their own preferences; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can update their own preferences" ON public.matching_preferences FOR UPDATE USING ((auth.uid() = user_id));


--
-- Name: professional_profiles Users can update their own professional profile; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can update their own professional profile" ON public.professional_profiles FOR UPDATE USING ((auth.uid() = user_id));


--
-- Name: professionals Users can update their own professional profile; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can update their own professional profile" ON public.professionals FOR UPDATE USING ((auth.uid() = user_id));


--
-- Name: profiles Users can update their own profile; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can update their own profile" ON public.profiles FOR UPDATE USING ((auth.uid() = user_id));


--
-- Name: soulconnect_profiles Users can update their own profile; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can update their own profile" ON public.soulconnect_profiles FOR UPDATE USING ((auth.uid() = user_id));


--
-- Name: user_relationships Users can update their own relationships; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can update their own relationships" ON public.user_relationships FOR UPDATE USING ((auth.uid() = user_id));


--
-- Name: event_reviews Users can update their own reviews; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can update their own reviews" ON public.event_reviews FOR UPDATE USING ((auth.uid() = reviewer_id));


--
-- Name: content_series Users can update their own series; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can update their own series" ON public.content_series FOR UPDATE USING ((auth.uid() = user_id));


--
-- Name: chat_sessions Users can update their own sessions; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can update their own sessions" ON public.chat_sessions FOR UPDATE USING (((auth.uid() = user1_id) OR (auth.uid() = user2_id)));


--
-- Name: accountability_partnerships Users can update their partnerships; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can update their partnerships" ON public.accountability_partnerships FOR UPDATE USING (((auth.uid() = user_id_1) OR (auth.uid() = user_id_2)));


--
-- Name: pet_profiles Users can update their pet profiles; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can update their pet profiles" ON public.pet_profiles FOR UPDATE USING ((auth.uid() = owner_id));


--
-- Name: media_library Users can upload media; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can upload media" ON public.media_library FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: calls Users can view calls they participated in; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view calls they participated in" ON public.calls FOR SELECT USING (((auth.uid() = initiator_id) OR (participants ? (auth.uid())::text)));


--
-- Name: soulconnect_conversations Users can view conversations in their matches; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view conversations in their matches" ON public.soulconnect_conversations FOR SELECT USING ((EXISTS ( SELECT 1
   FROM public.soulconnect_matches
  WHERE ((soulconnect_matches.id = soulconnect_conversations.match_id) AND ((soulconnect_matches.user_id = auth.uid()) OR (soulconnect_matches.matched_user_id = auth.uid()))))));


--
-- Name: documents Users can view documents they own or have permission to; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view documents they own or have permission to" ON public.documents FOR SELECT USING (((auth.uid() = owner_id) OR (EXISTS ( SELECT 1
   FROM public.resource_permissions
  WHERE ((resource_permissions.resource_id = documents.id) AND (resource_permissions.resource_type = 'document'::public.document_type) AND (resource_permissions.user_id = auth.uid()))))));


--
-- Name: emails Users can view emails in their account; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view emails in their account" ON public.emails FOR SELECT USING ((EXISTS ( SELECT 1
   FROM public.email_accounts
  WHERE ((email_accounts.id = emails.account_id) AND (email_accounts.user_id = auth.uid())))));


--
-- Name: drive_files Users can view files they own or have permission to; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view files they own or have permission to" ON public.drive_files FOR SELECT USING (((auth.uid() = owner_id) OR (EXISTS ( SELECT 1
   FROM public.resource_permissions
  WHERE ((resource_permissions.resource_id = drive_files.id) AND (resource_permissions.resource_type = 'file'::public.document_type) AND (resource_permissions.user_id = auth.uid()))))));


--
-- Name: group_members Users can view group members in their groups; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view group members in their groups" ON public.group_members FOR SELECT USING ((EXISTS ( SELECT 1
   FROM public.group_members gm
  WHERE ((gm.group_id = group_members.group_id) AND (gm.user_id = auth.uid())))));


--
-- Name: chat_groups Users can view groups they are members of; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view groups they are members of" ON public.chat_groups FOR SELECT USING ((EXISTS ( SELECT 1
   FROM public.group_members
  WHERE ((group_members.group_id = chat_groups.id) AND (group_members.user_id = auth.uid())))));


--
-- Name: soulconnect_messages Users can view messages in their conversations; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view messages in their conversations" ON public.soulconnect_messages FOR SELECT USING ((EXISTS ( SELECT 1
   FROM (public.soulconnect_conversations c
     JOIN public.soulconnect_matches m ON ((c.match_id = m.id)))
  WHERE ((c.id = soulconnect_messages.conversation_id) AND ((m.user_id = auth.uid()) OR (m.matched_user_id = auth.uid()))))));


--
-- Name: chat_messages Users can view messages in their sessions; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view messages in their sessions" ON public.chat_messages FOR SELECT USING ((EXISTS ( SELECT 1
   FROM public.chat_sessions
  WHERE ((chat_sessions.id = chat_messages.session_id) AND ((chat_sessions.user1_id = auth.uid()) OR (chat_sessions.user2_id = auth.uid()))))));


--
-- Name: direct_messages Users can view messages they sent or received; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view messages they sent or received" ON public.direct_messages FOR SELECT USING (((auth.uid() = sender_id) OR (auth.uid() = recipient_id)));


--
-- Name: messages Users can view messages they sent or received; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view messages they sent or received" ON public.messages FOR SELECT USING (((auth.uid() = sender_id) OR (auth.uid() = recipient_id) OR (EXISTS ( SELECT 1
   FROM public.group_members
  WHERE ((group_members.group_id = messages.group_id) AND (group_members.user_id = auth.uid()))))));


--
-- Name: ai_check_ins Users can view own check-ins; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view own check-ins" ON public.ai_check_ins FOR SELECT USING ((auth.uid() = user_id));


--
-- Name: emotional_events Users can view own emotional events; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view own emotional events" ON public.emotional_events FOR SELECT USING ((auth.uid() = user_id));


--
-- Name: saved_content Users can view own saved content; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view own saved content" ON public.saved_content FOR SELECT USING ((auth.uid() = user_id));


--
-- Name: listen_in_settings Users can view own settings; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view own settings" ON public.listen_in_settings FOR SELECT USING ((auth.uid() = user_id));


--
-- Name: user_states Users can view own state; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view own state" ON public.user_states FOR SELECT USING ((auth.uid() = user_id));


--
-- Name: resource_permissions Users can view permissions for resources they own; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view permissions for resources they own" ON public.resource_permissions FOR SELECT USING (((auth.uid() = granted_by) OR (auth.uid() = user_id)));


--
-- Name: presentations Users can view presentations they own or have permission to; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view presentations they own or have permission to" ON public.presentations FOR SELECT USING (((auth.uid() = owner_id) OR (EXISTS ( SELECT 1
   FROM public.resource_permissions
  WHERE ((resource_permissions.resource_id = presentations.id) AND (resource_permissions.resource_type = 'presentation'::public.document_type) AND (resource_permissions.user_id = auth.uid()))))));


--
-- Name: spreadsheets Users can view spreadsheets they own or have permission to; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view spreadsheets they own or have permission to" ON public.spreadsheets FOR SELECT USING (((auth.uid() = owner_id) OR (EXISTS ( SELECT 1
   FROM public.resource_permissions
  WHERE ((resource_permissions.resource_id = spreadsheets.id) AND (resource_permissions.resource_type = 'spreadsheet'::public.document_type) AND (resource_permissions.user_id = auth.uid()))))));


--
-- Name: id_verifications Users can view their own ID verifications; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view their own ID verifications" ON public.id_verifications FOR SELECT USING ((auth.uid() = user_id));


--
-- Name: work_life_balance_selections Users can view their own WLB selections; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view their own WLB selections" ON public.work_life_balance_selections FOR SELECT USING ((auth.uid() = user_id));


--
-- Name: advertisers Users can view their own advertiser profile; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view their own advertiser profile" ON public.advertisers FOR SELECT USING ((auth.uid() = user_id));


--
-- Name: article_views Users can view their own article views; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view their own article views" ON public.article_views FOR SELECT USING ((EXISTS ( SELECT 1
   FROM public.articles
  WHERE ((articles.id = article_views.article_id) AND (articles.user_id = auth.uid())))));


--
-- Name: articles Users can view their own articles; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view their own articles" ON public.articles FOR SELECT USING ((auth.uid() = user_id));


--
-- Name: bookings Users can view their own bookings; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view their own bookings" ON public.bookings FOR SELECT USING ((auth.uid() = user_id));


--
-- Name: burnout_assessments Users can view their own burnout assessments; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view their own burnout assessments" ON public.burnout_assessments FOR SELECT USING ((auth.uid() = user_id));


--
-- Name: donation_campaigns Users can view their own campaigns; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view their own campaigns" ON public.donation_campaigns FOR SELECT USING ((auth.uid() = user_id));


--
-- Name: cart_items Users can view their own cart items; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view their own cart items" ON public.cart_items FOR SELECT USING ((auth.uid() = user_id));


--
-- Name: category_selections Users can view their own category selections; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view their own category selections" ON public.category_selections FOR SELECT USING ((auth.uid() = user_id));


--
-- Name: user_practice_completions Users can view their own completions; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view their own completions" ON public.user_practice_completions FOR SELECT USING ((auth.uid() = user_id));


--
-- Name: connections Users can view their own connections; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view their own connections" ON public.connections FOR SELECT USING (((auth.uid() = follower_id) OR (auth.uid() = following_id)));


--
-- Name: platform_connections Users can view their own connections; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view their own connections" ON public.platform_connections FOR SELECT USING ((auth.uid() = user_id));


--
-- Name: ai_conversations Users can view their own conversations; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view their own conversations" ON public.ai_conversations FOR SELECT USING ((auth.uid() = user_id));


--
-- Name: email_accounts Users can view their own email account; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view their own email account" ON public.email_accounts FOR SELECT USING ((auth.uid() = user_id));


--
-- Name: experience_logs Users can view their own experience logs; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view their own experience logs" ON public.experience_logs FOR SELECT USING ((auth.uid() = user_id));


--
-- Name: folders Users can view their own folders; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view their own folders" ON public.folders FOR SELECT USING ((auth.uid() = user_id));


--
-- Name: marketplace_listings Users can view their own listings; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view their own listings" ON public.marketplace_listings FOR SELECT USING ((auth.uid() = seller_id));


--
-- Name: instructor_matches Users can view their own matches; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view their own matches" ON public.instructor_matches FOR SELECT USING ((auth.uid() = user_id));


--
-- Name: soulconnect_matches Users can view their own matches; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view their own matches" ON public.soulconnect_matches FOR SELECT USING (((auth.uid() = user_id) OR (auth.uid() = matched_user_id)));


--
-- Name: media_library Users can view their own media; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view their own media" ON public.media_library FOR SELECT USING ((auth.uid() = user_id));


--
-- Name: bible_notes Users can view their own notes; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view their own notes" ON public.bible_notes FOR SELECT USING ((auth.uid() = user_id));


--
-- Name: ai_nudges Users can view their own nudges; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view their own nudges" ON public.ai_nudges FOR SELECT USING ((auth.uid() = user_id));


--
-- Name: accountability_partnerships Users can view their own partnerships; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view their own partnerships" ON public.accountability_partnerships FOR SELECT USING (((auth.uid() = user_id_1) OR (auth.uid() = user_id_2)));


--
-- Name: pledges Users can view their own pledges; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view their own pledges" ON public.pledges FOR SELECT USING ((auth.uid() = user_id));


--
-- Name: matching_preferences Users can view their own preferences; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view their own preferences" ON public.matching_preferences FOR SELECT USING ((auth.uid() = user_id));


--
-- Name: profiles Users can view their own profile; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view their own profile" ON public.profiles FOR SELECT USING ((auth.uid() = user_id));


--
-- Name: devotional_progress Users can view their own progress; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view their own progress" ON public.devotional_progress FOR SELECT USING ((auth.uid() = user_id));


--
-- Name: user_relationships Users can view their own relationships; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view their own relationships" ON public.user_relationships FOR SELECT USING (((auth.uid() = user_id) OR (auth.uid() = connection_id)));


--
-- Name: chat_reports Users can view their own reports; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view their own reports" ON public.chat_reports FOR SELECT USING ((auth.uid() = reporter_id));


--
-- Name: user_roles Users can view their own roles; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view their own roles" ON public.user_roles FOR SELECT USING ((auth.uid() = user_id));


--
-- Name: content_series Users can view their own series; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view their own series" ON public.content_series FOR SELECT USING ((auth.uid() = user_id));


--
-- Name: chat_sessions Users can view their own sessions; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view their own sessions" ON public.chat_sessions FOR SELECT USING (((auth.uid() = user1_id) OR (auth.uid() = user2_id)));


--
-- Name: video_views Users can view their own viewing history; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view their own viewing history" ON public.video_views FOR SELECT USING ((auth.uid() = viewer_id));


--
-- Name: soulconnect_prayer_requests Users can view their prayer requests; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view their prayer requests" ON public.soulconnect_prayer_requests FOR SELECT USING (((auth.uid() = requester_id) OR (auth.uid() = recipient_id)));


--
-- Name: message_threads Users can view their threads; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can view their threads" ON public.message_threads FOR SELECT USING (((auth.uid() = participant1_id) OR (auth.uid() = participant2_id)));


--
-- Name: poll_votes Users can vote; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users can vote" ON public.poll_votes FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: votes Users cast votes; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users cast votes" ON public.votes FOR INSERT WITH CHECK (((auth.uid() = user_id) AND (EXISTS ( SELECT 1
   FROM public.ballots
  WHERE ((ballots.id = votes.ballot_id) AND (ballots.status = 'active'::public.ballot_status) AND ((ballots.open_date IS NULL) OR (ballots.open_date <= now())) AND ((ballots.close_date IS NULL) OR (ballots.close_date > now())))))));


--
-- Name: ballots Users create ballots; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users create ballots" ON public.ballots FOR INSERT WITH CHECK ((auth.uid() = creator_id));


--
-- Name: news_celebrations Users create celebrations; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users create celebrations" ON public.news_celebrations FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: news_comments Users create comments; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users create comments" ON public.news_comments FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: ballot_discussions Users create discussions; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users create discussions" ON public.ballot_discussions FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: news_submissions Users create submissions; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users create submissions" ON public.news_submissions FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: news_celebrations Users delete own celebrations; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users delete own celebrations" ON public.news_celebrations FOR DELETE USING ((auth.uid() = user_id));


--
-- Name: news_comments Users update own comments; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users update own comments" ON public.news_comments FOR UPDATE USING ((auth.uid() = user_id));


--
-- Name: ballot_discussions Users update own discussions; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users update own discussions" ON public.ballot_discussions FOR UPDATE USING ((auth.uid() = user_id));


--
-- Name: news_submissions Users update own drafts; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users update own drafts" ON public.news_submissions FOR UPDATE USING (((auth.uid() = user_id) AND (status = ANY (ARRAY['draft'::text, 'pending'::text]))));


--
-- Name: news_comments Users view own comments; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users view own comments" ON public.news_comments FOR SELECT USING ((auth.uid() = user_id));


--
-- Name: ballots Users view own created ballots; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users view own created ballots" ON public.ballots FOR SELECT USING ((auth.uid() = creator_id));


--
-- Name: news_submissions Users view own submissions; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users view own submissions" ON public.news_submissions FOR SELECT USING ((auth.uid() = user_id));


--
-- Name: votes Users view own votes; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Users view own votes" ON public.votes FOR SELECT USING ((auth.uid() = user_id));


--
-- Name: voter_rolls Voters view own eligibility; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY "Voters view own eligibility" ON public.voter_rolls FOR SELECT USING ((auth.uid() = user_id));


--
-- Name: accountability_partnerships; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.accountability_partnerships ENABLE ROW LEVEL SECURITY;

--
-- Name: activity_categories; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.activity_categories ENABLE ROW LEVEL SECURITY;

--
-- Name: ad_campaigns; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.ad_campaigns ENABLE ROW LEVEL SECURITY;

--
-- Name: ad_clicks; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.ad_clicks ENABLE ROW LEVEL SECURITY;

--
-- Name: ad_creative_assets; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.ad_creative_assets ENABLE ROW LEVEL SECURITY;

--
-- Name: ad_impressions; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.ad_impressions ENABLE ROW LEVEL SECURITY;

--
-- Name: ad_views; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.ad_views ENABLE ROW LEVEL SECURITY;

--
-- Name: advertisers; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.advertisers ENABLE ROW LEVEL SECURITY;

--
-- Name: ai_check_ins; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.ai_check_ins ENABLE ROW LEVEL SECURITY;

--
-- Name: ai_conversations; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.ai_conversations ENABLE ROW LEVEL SECURITY;

--
-- Name: ai_nudges; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.ai_nudges ENABLE ROW LEVEL SECURITY;

--
-- Name: article_comments; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.article_comments ENABLE ROW LEVEL SECURITY;

--
-- Name: article_likes; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.article_likes ENABLE ROW LEVEL SECURITY;

--
-- Name: article_views; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.article_views ENABLE ROW LEVEL SECURITY;

--
-- Name: articles; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;

--
-- Name: user_badges award_badges; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY award_badges ON public.user_badges FOR INSERT WITH CHECK (true);


--
-- Name: badges; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.badges ENABLE ROW LEVEL SECURITY;

--
-- Name: ballot_audit_log; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.ballot_audit_log ENABLE ROW LEVEL SECURITY;

--
-- Name: ballot_discussions; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.ballot_discussions ENABLE ROW LEVEL SECURITY;

--
-- Name: ballots; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.ballots ENABLE ROW LEVEL SECURITY;

--
-- Name: bible_notes; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.bible_notes ENABLE ROW LEVEL SECURITY;

--
-- Name: blocked_users; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.blocked_users ENABLE ROW LEVEL SECURITY;

--
-- Name: bookings; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;

--
-- Name: burnout_assessments; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.burnout_assessments ENABLE ROW LEVEL SECURITY;

--
-- Name: calendar_integrations; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.calendar_integrations ENABLE ROW LEVEL SECURITY;

--
-- Name: calls; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.calls ENABLE ROW LEVEL SECURITY;

--
-- Name: campaign_updates; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.campaign_updates ENABLE ROW LEVEL SECURITY;

--
-- Name: cart_items; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.cart_items ENABLE ROW LEVEL SECURITY;

--
-- Name: categories; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;

--
-- Name: category_selections; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.category_selections ENABLE ROW LEVEL SECURITY;

--
-- Name: channel_subscriptions; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.channel_subscriptions ENABLE ROW LEVEL SECURITY;

--
-- Name: chat_groups; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.chat_groups ENABLE ROW LEVEL SECURITY;

--
-- Name: chat_messages; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.chat_messages ENABLE ROW LEVEL SECURITY;

--
-- Name: chat_reports; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.chat_reports ENABLE ROW LEVEL SECURITY;

--
-- Name: chat_sessions; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.chat_sessions ENABLE ROW LEVEL SECURITY;

--
-- Name: community_posts; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.community_posts ENABLE ROW LEVEL SECURITY;

--
-- Name: conference_rooms; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.conference_rooms ENABLE ROW LEVEL SECURITY;

--
-- Name: connections; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.connections ENABLE ROW LEVEL SECURITY;

--
-- Name: content_preferences; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.content_preferences ENABLE ROW LEVEL SECURITY;

--
-- Name: content_series; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.content_series ENABLE ROW LEVEL SECURITY;

--
-- Name: experience_logs create_exp_logs; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY create_exp_logs ON public.experience_logs FOR INSERT WITH CHECK (true);


--
-- Name: user_levels create_level; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY create_level ON public.user_levels FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: marketplace_listings create_listing; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY create_listing ON public.marketplace_listings FOR INSERT WITH CHECK ((auth.uid() = seller_id));


--
-- Name: marketplace_reviews create_review; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY create_review ON public.marketplace_reviews FOR INSERT WITH CHECK ((auth.uid() = reviewer_id));


--
-- Name: live_streams create_stream; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY create_stream ON public.live_streams FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: message_threads create_thread; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY create_thread ON public.message_threads FOR INSERT WITH CHECK (((auth.uid() = participant1_id) OR (auth.uid() = participant2_id)));


--
-- Name: crisis_events; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.crisis_events ENABLE ROW LEVEL SECURITY;

--
-- Name: marketplace_listings delete_own_listing; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY delete_own_listing ON public.marketplace_listings FOR DELETE USING ((auth.uid() = seller_id));


--
-- Name: live_streams delete_own_stream; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY delete_own_stream ON public.live_streams FOR DELETE USING ((auth.uid() = user_id));


--
-- Name: devotional_progress; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.devotional_progress ENABLE ROW LEVEL SECURITY;

--
-- Name: devotional_topics; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.devotional_topics ENABLE ROW LEVEL SECURITY;

--
-- Name: devotionals; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.devotionals ENABLE ROW LEVEL SECURITY;

--
-- Name: direct_messages; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.direct_messages ENABLE ROW LEVEL SECURITY;

--
-- Name: documents; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.documents ENABLE ROW LEVEL SECURITY;

--
-- Name: donation_campaigns; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.donation_campaigns ENABLE ROW LEVEL SECURITY;

--
-- Name: donations; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.donations ENABLE ROW LEVEL SECURITY;

--
-- Name: drive_files; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.drive_files ENABLE ROW LEVEL SECURITY;

--
-- Name: email_accounts; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.email_accounts ENABLE ROW LEVEL SECURITY;

--
-- Name: emails; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.emails ENABLE ROW LEVEL SECURITY;

--
-- Name: emotional_events; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.emotional_events ENABLE ROW LEVEL SECURITY;

--
-- Name: endorsements; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.endorsements ENABLE ROW LEVEL SECURITY;

--
-- Name: event_reviews; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.event_reviews ENABLE ROW LEVEL SECURITY;

--
-- Name: event_rsvps; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.event_rsvps ENABLE ROW LEVEL SECURITY;

--
-- Name: events; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;

--
-- Name: experience_logs; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.experience_logs ENABLE ROW LEVEL SECURITY;

--
-- Name: folders; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.folders ENABLE ROW LEVEL SECURITY;

--
-- Name: forum_members; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.forum_members ENABLE ROW LEVEL SECURITY;

--
-- Name: forum_post_reactions; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.forum_post_reactions ENABLE ROW LEVEL SECURITY;

--
-- Name: forum_posts; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.forum_posts ENABLE ROW LEVEL SECURITY;

--
-- Name: forums; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.forums ENABLE ROW LEVEL SECURITY;

--
-- Name: freelance_gigs; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.freelance_gigs ENABLE ROW LEVEL SECURITY;

--
-- Name: group_members; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.group_members ENABLE ROW LEVEL SECURITY;

--
-- Name: group_post_comments; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.group_post_comments ENABLE ROW LEVEL SECURITY;

--
-- Name: group_post_reactions; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.group_post_reactions ENABLE ROW LEVEL SECURITY;

--
-- Name: group_posts; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.group_posts ENABLE ROW LEVEL SECURITY;

--
-- Name: groups; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.groups ENABLE ROW LEVEL SECURITY;

--
-- Name: id_verifications; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.id_verifications ENABLE ROW LEVEL SECURITY;

--
-- Name: instructor_matches; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.instructor_matches ENABLE ROW LEVEL SECURITY;

--
-- Name: instructors; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.instructors ENABLE ROW LEVEL SECURITY;

--
-- Name: interests; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.interests ENABLE ROW LEVEL SECURITY;

--
-- Name: job_applications; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.job_applications ENABLE ROW LEVEL SECURITY;

--
-- Name: job_listings; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.job_listings ENABLE ROW LEVEL SECURITY;

--
-- Name: listen_in_settings; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.listen_in_settings ENABLE ROW LEVEL SECURITY;

--
-- Name: live_streams; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.live_streams ENABLE ROW LEVEL SECURITY;

--
-- Name: marketplace_categories; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.marketplace_categories ENABLE ROW LEVEL SECURITY;

--
-- Name: marketplace_listings; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.marketplace_listings ENABLE ROW LEVEL SECURITY;

--
-- Name: marketplace_reviews; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.marketplace_reviews ENABLE ROW LEVEL SECURITY;

--
-- Name: matching_preferences; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.matching_preferences ENABLE ROW LEVEL SECURITY;

--
-- Name: media_library; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.media_library ENABLE ROW LEVEL SECURITY;

--
-- Name: message_threads; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.message_threads ENABLE ROW LEVEL SECURITY;

--
-- Name: messages; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;

--
-- Name: news_categories; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.news_categories ENABLE ROW LEVEL SECURITY;

--
-- Name: news_celebrations; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.news_celebrations ENABLE ROW LEVEL SECURITY;

--
-- Name: news_comments; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.news_comments ENABLE ROW LEVEL SECURITY;

--
-- Name: news_submissions; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.news_submissions ENABLE ROW LEVEL SECURITY;

--
-- Name: office_members; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.office_members ENABLE ROW LEVEL SECURITY;

--
-- Name: offices; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.offices ENABLE ROW LEVEL SECURITY;

--
-- Name: partnership_messages; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.partnership_messages ENABLE ROW LEVEL SECURITY;

--
-- Name: pet_profiles; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.pet_profiles ENABLE ROW LEVEL SECURITY;

--
-- Name: platform_connections; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.platform_connections ENABLE ROW LEVEL SECURITY;

--
-- Name: playlist_items; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.playlist_items ENABLE ROW LEVEL SECURITY;

--
-- Name: pledges; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.pledges ENABLE ROW LEVEL SECURITY;

--
-- Name: poll_options; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.poll_options ENABLE ROW LEVEL SECURITY;

--
-- Name: poll_votes; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.poll_votes ENABLE ROW LEVEL SECURITY;

--
-- Name: polls; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.polls ENABLE ROW LEVEL SECURITY;

--
-- Name: post_comments; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.post_comments ENABLE ROW LEVEL SECURITY;

--
-- Name: post_reactions; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.post_reactions ENABLE ROW LEVEL SECURITY;

--
-- Name: post_shares; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.post_shares ENABLE ROW LEVEL SECURITY;

--
-- Name: practice_tasks; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.practice_tasks ENABLE ROW LEVEL SECURITY;

--
-- Name: presentations; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.presentations ENABLE ROW LEVEL SECURITY;

--
-- Name: products; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

--
-- Name: professional_profiles; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.professional_profiles ENABLE ROW LEVEL SECURITY;

--
-- Name: professionals; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.professionals ENABLE ROW LEVEL SECURITY;

--
-- Name: profiles; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

--
-- Name: resource_permissions; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.resource_permissions ENABLE ROW LEVEL SECURITY;

--
-- Name: saved_content; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.saved_content ENABLE ROW LEVEL SECURITY;

--
-- Name: stream_chats send_chat; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY send_chat ON public.stream_chats FOR INSERT WITH CHECK ((auth.uid() = user_id));


--
-- Name: direct_messages send_message; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY send_message ON public.direct_messages FOR INSERT WITH CHECK ((auth.uid() = sender_id));


--
-- Name: service_categories; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.service_categories ENABLE ROW LEVEL SECURITY;

--
-- Name: services; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;

--
-- Name: social_posts; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.social_posts ENABLE ROW LEVEL SECURITY;

--
-- Name: soulconnect_conversations; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.soulconnect_conversations ENABLE ROW LEVEL SECURITY;

--
-- Name: soulconnect_endorsements; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.soulconnect_endorsements ENABLE ROW LEVEL SECURITY;

--
-- Name: soulconnect_matches; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.soulconnect_matches ENABLE ROW LEVEL SECURITY;

--
-- Name: soulconnect_messages; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.soulconnect_messages ENABLE ROW LEVEL SECURITY;

--
-- Name: soulconnect_prayer_requests; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.soulconnect_prayer_requests ENABLE ROW LEVEL SECURITY;

--
-- Name: soulconnect_profiles; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.soulconnect_profiles ENABLE ROW LEVEL SECURITY;

--
-- Name: spreadsheets; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.spreadsheets ENABLE ROW LEVEL SECURITY;

--
-- Name: stream_chats; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.stream_chats ENABLE ROW LEVEL SECURITY;

--
-- Name: direct_messages update_message_read; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY update_message_read ON public.direct_messages FOR UPDATE USING ((auth.uid() = recipient_id));


--
-- Name: user_levels update_own_level; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY update_own_level ON public.user_levels FOR UPDATE USING ((auth.uid() = user_id));


--
-- Name: marketplace_listings update_own_listing; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY update_own_listing ON public.marketplace_listings FOR UPDATE USING ((auth.uid() = seller_id));


--
-- Name: live_streams update_own_stream; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY update_own_stream ON public.live_streams FOR UPDATE USING ((auth.uid() = user_id));


--
-- Name: user_badges; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.user_badges ENABLE ROW LEVEL SECURITY;

--
-- Name: user_habits_goals; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.user_habits_goals ENABLE ROW LEVEL SECURITY;

--
-- Name: user_interests; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.user_interests ENABLE ROW LEVEL SECURITY;

--
-- Name: user_levels; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.user_levels ENABLE ROW LEVEL SECURITY;

--
-- Name: user_practice_completions; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.user_practice_completions ENABLE ROW LEVEL SECURITY;

--
-- Name: user_relationships; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.user_relationships ENABLE ROW LEVEL SECURITY;

--
-- Name: user_roles; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

--
-- Name: user_states; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.user_states ENABLE ROW LEVEL SECURITY;

--
-- Name: video_analytics; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.video_analytics ENABLE ROW LEVEL SECURITY;

--
-- Name: video_channels; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.video_channels ENABLE ROW LEVEL SECURITY;

--
-- Name: video_comments; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.video_comments ENABLE ROW LEVEL SECURITY;

--
-- Name: video_likes; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.video_likes ENABLE ROW LEVEL SECURITY;

--
-- Name: video_playlists; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.video_playlists ENABLE ROW LEVEL SECURITY;

--
-- Name: video_views; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.video_views ENABLE ROW LEVEL SECURITY;

--
-- Name: videos; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.videos ENABLE ROW LEVEL SECURITY;

--
-- Name: marketplace_listings view_active_listings; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY view_active_listings ON public.marketplace_listings FOR SELECT USING (((status = 'active'::text) OR (auth.uid() = seller_id)));


--
-- Name: badges view_badges; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY view_badges ON public.badges FOR SELECT USING (true);


--
-- Name: marketplace_categories view_categories; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY view_categories ON public.marketplace_categories FOR SELECT USING (true);


--
-- Name: user_levels view_levels; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY view_levels ON public.user_levels FOR SELECT USING (true);


--
-- Name: live_streams view_live_streams; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY view_live_streams ON public.live_streams FOR SELECT USING (((status = ANY (ARRAY['live'::text, 'ended'::text])) OR (auth.uid() = user_id)));


--
-- Name: experience_logs view_own_exp_logs; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY view_own_exp_logs ON public.experience_logs FOR SELECT USING ((auth.uid() = user_id));


--
-- Name: direct_messages view_own_messages; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY view_own_messages ON public.direct_messages FOR SELECT USING (((auth.uid() = sender_id) OR (auth.uid() = recipient_id)));


--
-- Name: message_threads view_own_threads; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY view_own_threads ON public.message_threads FOR SELECT USING (((auth.uid() = participant1_id) OR (auth.uid() = participant2_id)));


--
-- Name: marketplace_reviews view_reviews; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY view_reviews ON public.marketplace_reviews FOR SELECT USING (true);


--
-- Name: stream_chats view_stream_chats; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY view_stream_chats ON public.stream_chats FOR SELECT USING ((EXISTS ( SELECT 1
   FROM public.live_streams
  WHERE ((live_streams.id = stream_chats.stream_id) AND (live_streams.status = 'live'::text)))));


--
-- Name: user_badges view_user_badges; Type: POLICY; Schema: public; Owner: -
--

CREATE POLICY view_user_badges ON public.user_badges FOR SELECT USING (true);


--
-- Name: voter_rolls; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.voter_rolls ENABLE ROW LEVEL SECURITY;

--
-- Name: votes; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.votes ENABLE ROW LEVEL SECURITY;

--
-- Name: work_contracts; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.work_contracts ENABLE ROW LEVEL SECURITY;

--
-- Name: work_life_balance_selections; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.work_life_balance_selections ENABLE ROW LEVEL SECURITY;

--
-- Name: work_reviews; Type: ROW SECURITY; Schema: public; Owner: -
--

ALTER TABLE public.work_reviews ENABLE ROW LEVEL SECURITY;

--
-- PostgreSQL database dump complete
--


