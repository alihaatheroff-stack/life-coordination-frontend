import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const supabaseAdmin = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false
        }
      }
    )

    // Sample PSP data
    const samplePSPs = [
      {
        email: 'thomas.powell@demo.com',
        password: 'Demo123!',
        profile: {
          name: 'Thomas Powell',
          title: 'Senior Real Estate Agent',
          bio: 'Over 15 years of experience in residential and commercial property sales. Specializing in luxury homes and investment properties across the metro area.',
          specialty: 'Residential Agent',
          location: 'Los Angeles, CA',
          rating: 4.9,
          total_reviews: 127,
          verified: true
        },
        services: [
          {
            title: 'Luxury Home Sales',
            description: 'Complete service for buying or selling luxury residential properties. White-glove treatment throughout the entire process.',
            specialty: 'Residential Sales',
            price_starting: 25000,
            delivery_time_days: 90
          },
          {
            title: 'Investment Property Consultation',
            description: 'Expert analysis and acquisition support for investment properties. ROI projections and market analysis included.',
            specialty: 'Investment',
            price_starting: 5000,
            delivery_time_days: 30
          }
        ]
      },
      {
        email: 'sarah.martinez@demo.com',
        password: 'Demo123!',
        profile: {
          name: 'Sarah Martinez',
          title: 'Commercial Property Consultant',
          bio: 'Expert in commercial real estate with a focus on office spaces and retail properties. Helping businesses find their perfect location since 2010.',
          specialty: 'Commercial Agent',
          location: 'New York, NY',
          rating: 4.8,
          total_reviews: 93,
          verified: true
        },
        services: [
          {
            title: 'Office Space Leasing',
            description: 'Find the perfect office space for your business. Negotiation and lease review included.',
            specialty: 'Commercial Leasing',
            price_starting: 15000,
            delivery_time_days: 60
          },
          {
            title: 'Retail Location Analysis',
            description: 'Comprehensive market analysis for retail locations. Traffic patterns, demographics, and competition analysis.',
            specialty: 'Retail',
            price_starting: 8000,
            delivery_time_days: 45
          }
        ]
      },
      {
        email: 'michael.chen@demo.com',
        password: 'Demo123!',
        profile: {
          name: 'Michael Chen',
          title: 'Mortgage Consultant',
          bio: 'Helping families secure the best mortgage rates for their dream homes. VA loans, FHA, and conventional financing specialist.',
          specialty: 'Mortgage Consultant',
          location: 'San Francisco, CA',
          rating: 5.0,
          total_reviews: 215,
          verified: true
        },
        services: [
          {
            title: 'Home Loan Pre-Approval',
            description: 'Fast-track pre-approval for home loans. Get qualified in as little as 24 hours.',
            specialty: 'Mortgage',
            price_starting: 500,
            delivery_time_days: 3
          },
          {
            title: 'Refinancing Consultation',
            description: 'Lower your monthly payments with expert refinancing advice. Rate comparison and savings analysis.',
            specialty: 'Mortgage',
            price_starting: 750,
            delivery_time_days: 14
          }
        ]
      }
    ]

    const createdPSPs = []

    for (const psp of samplePSPs) {
      // Create auth user
      const { data: userData, error: userError } = await supabaseAdmin.auth.admin.createUser({
        email: psp.email,
        password: psp.password,
        email_confirm: true
      })

      if (userError) {
        console.error(`Error creating user ${psp.email}:`, userError)
        continue
      }

      // Create professional profile
      const { data: professional, error: professionalError } = await supabaseAdmin
        .from('professionals')
        .insert({
          user_id: userData.user.id,
          ...psp.profile
        })
        .select()
        .single()

      if (professionalError) {
        console.error(`Error creating professional for ${psp.email}:`, professionalError)
        continue
      }

      // Create services
      const servicesWithProfessionalId = psp.services.map(service => ({
        ...service,
        professional_id: professional.id
      }))

      const { error: servicesError } = await supabaseAdmin
        .from('services')
        .insert(servicesWithProfessionalId)

      if (servicesError) {
        console.error(`Error creating services for ${psp.email}:`, servicesError)
      }

      createdPSPs.push({
        email: psp.email,
        professional_id: professional.id
      })
    }

    return new Response(
      JSON.stringify({ 
        success: true,
        message: `Created ${createdPSPs.length} sample PSPs`,
        psps: createdPSPs
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )

  } catch (error) {
    console.error('Error:', error)
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred'
    return new Response(
      JSON.stringify({ error: errorMessage }),
      { 
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    )
  }
})
