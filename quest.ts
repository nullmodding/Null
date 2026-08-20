// @ts-nocheck
declare const ptr: any;
declare const Interceptor: any;
declare const Module: any;
declare const Memory: any;
declare const NativeFunction: any;
declare const Script: any;
const QUEST_PLATFORM = 1;
const SYMBOL_MAPPING: { [key: string]: string } = {
  "il2cpp_init": "ULDenDtIaKj",
  "il2cpp_init_utf16": "ZAVQoSCvUSL",
  "il2cpp_shutdown": "KhKaqOftnkx",
  "il2cpp_set_config_dir": "UCeOylXlzuh",
  "il2cpp_set_data_dir": "wQVtHBLYZSg",
  "il2cpp_set_temp_dir": "FuUeBXeFiur",
  "il2cpp_set_commandline_arguments": "mEsnklSVUUG",
  "il2cpp_set_commandline_arguments_utf16": "vO_nDJjDaFc",
  "il2cpp_set_config_utf16": "fbKuqNPAwhV",
  "il2cpp_set_config": "vWTXZhtoRIj",
  "il2cpp_set_memory_callbacks": "YNTsGgIqDXG",
  "il2cpp_memory_pool_set_region_size": "BzhvtoTQxvc",
  "il2cpp_memory_pool_get_region_size": "gwsVpOdSohR",
  "il2cpp_get_corlib": "vLPnXznJOkX",
  "il2cpp_add_internal_call": "YFYqcdmiPfe",
  "il2cpp_resolve_icall": "LFhGOonWlxc",
  "il2cpp_alloc": "CXHLeWBWvc_",
  "il2cpp_free": "BM_pLwShWIY",
  "il2cpp_array_class_get": "IXJPVTxctJJ",
  "il2cpp_array_length": "wwtKnpzkRoM",
  "il2cpp_array_get_byte_length": "SJHTbhcXKGq",
  "il2cpp_array_new": "HzefwtXFZW_",
  "il2cpp_array_new_specific": "fXOkwjzuqFJ",
  "il2cpp_array_new_full": "ShLmXapscnJ",
  "il2cpp_bounded_array_class_get": "MkLqtDOlJYl",
  "il2cpp_array_element_size": "MeslfUpyUFy",
  "il2cpp_assembly_get_image": "YxK_ZtZKEIg",
  "il2cpp_class_for_each": "iJWY_gsBlts",
  "il2cpp_class_enum_basetype": "ehYjutGLLIx",
  "il2cpp_class_is_inited": "yXzZAWIYoRN",
  "il2cpp_class_is_generic": "OhoupcFcEIa",
  "il2cpp_class_is_inflated": "LGkjkjpblAu",
  "il2cpp_class_is_assignable_from": "gNYqyjVwooo",
  "il2cpp_class_is_subclass_of": "OzjNPodTdbM",
  "il2cpp_class_has_parent": "ySnJCgmrQjs",
  "il2cpp_class_from_il2cpp_type": "bsTXfpjtbPj",
  "il2cpp_class_from_name": "zfwSLDXvGAe",
  "il2cpp_class_from_system_type": "pNwmBTZkPkW",
  "il2cpp_class_get_element_class": "czODsuCrcPB",
  "il2cpp_class_get_events": "NhEhiIjjpCQ",
  "il2cpp_class_get_fields": "jgTKpKQrMTn",
  "il2cpp_class_get_nested_types": "PEsPUDPlpHU",
  "il2cpp_class_get_interfaces": "lTximgBqESb",
  "il2cpp_class_get_properties": "amvFxWoCDdx",
  "il2cpp_class_get_property_from_name": "cQDAatxsSVw",
  "il2cpp_class_get_field_from_name": "xCwLknuBWpg",
  "il2cpp_class_get_methods": "SEsfWnMMHEe",
  "il2cpp_class_get_method_from_name": "pSKEdUoIoZx",
  "il2cpp_class_get_name": "EDSzFqP_dLu",
  "il2cpp_type_get_name_chunked": "dIoHmRkaUvT",
  "il2cpp_class_get_namespace": "Exffaww_KnO",
  "il2cpp_class_get_parent": "omsgzMbaBvG",
  "il2cpp_class_get_declaring_type": "lqh_UfSRsVR",
  "il2cpp_class_instance_size": "BDfeiJefBXw",
  "il2cpp_class_num_fields": "hLbyIaCxhxc",
  "il2cpp_class_is_valuetype": "DEbCOpLGZpQ",
  "il2cpp_class_value_size": "MClEuwdCDyI",
  "il2cpp_class_is_blittable": "H_fIvZWPywj",
  "il2cpp_class_get_flags": "CmmJdQpTUvg",
  "il2cpp_class_is_abstract": "lakEscbdZSf",
  "il2cpp_class_is_interface": "KqqivfhiPZZ",
  "il2cpp_class_array_element_size": "IupLmnccbgW",
  "il2cpp_class_from_type": "QxcVaTTvOYy",
  "il2cpp_class_get_type": "imXFaPMsTEU",
  "il2cpp_class_get_type_token": "ffjcNXPStls",
  "il2cpp_class_has_attribute": "MAOllgfGOSo",
  "il2cpp_class_has_references": "OYZhbDYrNMQ",
  "il2cpp_class_is_enum": "DGqYUlXGBLX",
  "il2cpp_class_get_image": "FevvEHMcQuW",
  "il2cpp_class_get_assemblyname": "MHmjXvGGeWX",
  "il2cpp_class_get_rank": "nXuWWKnGomf",
  "il2cpp_class_get_data_size": "pCjpYBYjXJI",
  "il2cpp_class_get_static_field_data": "LaQYrxKAPcJ",
  "il2cpp_stats_dump_to_file": "MuJKjrBmSTf",
  "il2cpp_stats_get_value": "zcnpWOyjQdQ",
  "il2cpp_domain_get": "TmmPMXSXBod",
  "il2cpp_domain_assembly_open": "JNjDz_CSzOE",
  "il2cpp_domain_get_assemblies": "QfFHWMFbUHs",
  "il2cpp_raise_exception": "CdQyVHBnpgJ",
  "il2cpp_exception_from_name_msg": "NiBbSVamQXb",
  "il2cpp_get_exception_argument_null": "QxMANWKhgov",
  "il2cpp_format_exception": "GelFEFhmKsr",
  "il2cpp_format_stack_trace": "YRvUXEgVCax",
  "il2cpp_unhandled_exception": "SyoTxUBCLru",
  "il2cpp_native_stack_trace": "uQqWEtusvbS",
  "il2cpp_field_get_flags": "EETHBkfxLZk",
  "il2cpp_field_get_from_reflection": "STquvMvfxcN",
  "il2cpp_field_get_name": "xqFEEZPvdVF",
  "il2cpp_field_get_parent": "CkiDOvOrFpz",
  "il2cpp_field_get_object": "mxCoDK_lzKP",
  "il2cpp_field_get_offset": "QnbRAGjgRGO",
  "il2cpp_field_get_type": "w_lfNYQAuhv",
  "il2cpp_field_get_value": "EQHrequvABU",
  "il2cpp_field_get_value_object": "nun_sDGOZBb",
  "il2cpp_field_has_attribute": "tCwZcxddEel",
  "il2cpp_field_set_value": "nUYlmg_hlC_",
  "il2cpp_field_static_get_value": "CImdeiQPREt",
  "il2cpp_field_static_set_value": "Zb_AMTkfFgQ",
  "il2cpp_field_set_value_object": "HEPzHCWVaDk",
  "il2cpp_field_is_literal": "osyDIshdxYf",
  "il2cpp_gc_collect": "WqfBBMZboBv",
  "il2cpp_gc_collect_a_little": "isFacYBlaHh",
  "il2cpp_gc_start_incremental_collection": "KOCZGie_FdF",
  "il2cpp_gc_disable": "zZhGcvlmLjU",
  "il2cpp_gc_enable": "K_GNwQhrihe",
  "il2cpp_gc_is_disabled": "XlrUCUQxLAs",
  "il2cpp_gc_set_mode": "LppuRpq_orN",
  "il2cpp_gc_get_max_time_slice_ns": "PcWPqgYJBKP",
  "il2cpp_gc_set_max_time_slice_ns": "rYEZNciJlHS",
  "il2cpp_gc_is_incremental": "ADikBgDwmHr",
  "il2cpp_gc_get_used_size": "JasBzlliUzM",
  "il2cpp_gc_get_heap_size": "abfqscq_ESQ",
  "il2cpp_gc_wbarrier_set_field": "bFMWwtIbLPR",
  "il2cpp_gc_has_strict_wbarriers": "UCTDMTfoGDj",
  "il2cpp_gc_set_external_allocation_tracker": "mKQBpDNOsei",
  "il2cpp_gc_set_external_wbarrier_tracker": "ynnBkCbHCRv",
  "il2cpp_gc_foreach_heap": "nkFvlaOiIzt",
  "il2cpp_stop_gc_world": "ZUbObmFsFFp",
  "il2cpp_start_gc_world": "wKttHxsCEjh",
  "il2cpp_gc_alloc_fixed": "vNc_iKbOawT",
  "il2cpp_gc_free_fixed": "VaGcpYWBjXE",
  "il2cpp_gchandle_new": "nBEbWCayWyo",
  "il2cpp_gchandle_new_weakref": "oVhUaoRChCq",
  "il2cpp_gchandle_get_target": "IziqdWfGYUO",
  "il2cpp_gchandle_free": "LVDiaXAsMNc",
  "il2cpp_gchandle_foreach_get_target": "YscMdeDmoOO",
  "il2cpp_object_header_size": "kNVUyYLuADs",
  "il2cpp_array_object_header_size": "PczoTaTCjaD",
  "il2cpp_offset_of_array_length_in_array_object_header": "EuHyjMhcZte",
  "il2cpp_offset_of_array_bounds_in_array_object_header": "zUhgiHz_JXR",
  "il2cpp_allocation_granularity": "c_MOPegdC_d",
  "il2cpp_unity_liveness_allocate_struct": "YyqfSIMCYTo",
  "il2cpp_unity_liveness_calculation_from_root": "cWOTsDkyNCx",
  "il2cpp_unity_liveness_calculation_from_statics": "VpPTFGtwN_h",
  "il2cpp_unity_liveness_finalize": "l_SSslqjMEN",
  "il2cpp_unity_liveness_free_struct": "jTStMpGFFeJ",
  "il2cpp_method_get_return_type": "bkAPQlXKhTo",
  "il2cpp_method_get_declaring_type": "UiZZThcnKWL",
  "il2cpp_method_get_name": "NyKdJfdKBZ_",
  "il2cpp_method_get_from_reflection": "dcgogqHFIZQ",
  "il2cpp_method_get_object": "mqOPRkMiKwC",
  "il2cpp_method_is_generic": "Qsunc_sbnam",
  "il2cpp_method_is_inflated": "FeoqzJCtjGR",
  "il2cpp_method_is_instance": "pzOEXySUJjH",
  "il2cpp_method_get_param_count": "DeaPixAFWFK",
  "il2cpp_method_get_param": "CxLxCxwAhWd",
  "il2cpp_method_get_class": "lTVXzsPWSQF",
  "il2cpp_method_has_attribute": "DwNCRvsqzon",
  "il2cpp_method_get_flags": "SEClsdpAJXB",
  "il2cpp_method_get_token": "QbykMruuuCJ",
  "il2cpp_method_get_param_name": "AOwEVRTTCZy",
  "il2cpp_property_get_flags": "BezlclGboPh",
  "il2cpp_property_get_get_method": "mmI_FrTQlOW",
  "il2cpp_property_get_set_method": "z_uAtleiumO",
  "il2cpp_property_get_name": "XvgEqlaZqzX",
  "il2cpp_property_get_parent": "VagkNz_UsVp",
  "il2cpp_object_get_class": "zRFQsTrMEXJ",
  "il2cpp_object_get_size": "OHknRrRooEe",
  "il2cpp_object_get_virtual_method": "QzgbDFCvtsO",
  "il2cpp_object_new": "lsnu_KCkbWS",
  "il2cpp_object_unbox": "fY_vKuaZqWX",
  "il2cpp_value_box": "ftvnGGStnxl",
  "il2cpp_monitor_enter": "TFTMfYwlTLr",
  "il2cpp_monitor_try_enter": "SkZJfqClcM_",
  "il2cpp_monitor_exit": "FCQLZZLSXqA",
  "il2cpp_monitor_pulse": "XXyuVruxN_e",
  "il2cpp_monitor_pulse_all": "BCuqvFFhAIa",
  "il2cpp_monitor_wait": "HBQcyLVexJq",
  "il2cpp_monitor_try_wait": "uvPPIwqIyVJ",
  "il2cpp_runtime_invoke": "INJRNlRrtM_",
  "il2cpp_runtime_invoke_convert_args": "SriUwkGkAQH",
  "il2cpp_runtime_class_init": "XBULHPWQneF",
  "il2cpp_runtime_object_init": "IFBkXyssYbP",
  "il2cpp_runtime_object_init_exception": "lsMYPiqJYSh",
  "il2cpp_runtime_unhandled_exception_policy_set": "KpOFgcotQgT",
  "il2cpp_string_length": "ZLBLhKEozAP",
  "il2cpp_string_chars": "yOUcAifKQYA",
  "il2cpp_string_new": "CuiIaxDGqdL",
  "il2cpp_string_new_len": "RvFylEI_LLy",
  "il2cpp_string_new_utf16": "_pMncNODTgW",
  "il2cpp_string_new_wrapper": "digqua_uNic",
  "il2cpp_string_intern": "ktZgFDMIUZP",
  "il2cpp_string_is_interned": "gteKVOReatG",
  "il2cpp_thread_current": "qeZhfnInDVZ",
  "il2cpp_thread_attach": "mbMFMvFWklZ",
  "il2cpp_thread_detach": "pboECeWzBjg",
  "il2cpp_is_vm_thread": "qEdJVmEXUGi",
  "il2cpp_current_thread_walk_frame_stack": "NTnVNZIWdCH",
  "il2cpp_thread_walk_frame_stack": "YOmMmzDfbNW",
  "il2cpp_current_thread_get_top_frame": "msFMOJUnQTm",
  "il2cpp_thread_get_top_frame": "YHAkGEuqncj",
  "il2cpp_current_thread_get_frame_at": "ypnIKGOnTd_",
  "il2cpp_thread_get_frame_at": "cHkzjasJdJJ",
  "il2cpp_current_thread_get_stack_depth": "PkEYmNtaYBn",
  "il2cpp_thread_get_stack_depth": "XJNSQyeWxyY",
  "il2cpp_override_stack_backtrace": "kt_mA_bBWhx",
  "il2cpp_type_get_object": "iQaMqQzvMkd",
  "il2cpp_type_get_type": "uqoqrLSgFSz",
  "il2cpp_type_get_class_or_element_class": "_KQYiizenTL",
  "il2cpp_type_get_name": "jEeM_Ieemrf",
  "il2cpp_type_is_byref": "hBxDaBgUphU",
  "il2cpp_type_get_attrs": "eGkAjYsGkQs",
  "il2cpp_type_equals": "lqodxxwOIdF",
  "il2cpp_type_get_assembly_qualified_name": "peBBSRal_cT",
  "il2cpp_type_get_reflection_name": "VeSfliNGsNv",
  "il2cpp_type_is_static": "YGIscgmy_Fw",
  "il2cpp_type_is_pointer_type": "tJfQHKq_hQy",
  "il2cpp_image_get_assembly": "JBDyBbhzFtD",
  "il2cpp_image_get_name": "dmHaesPBnxp",
  "il2cpp_image_get_filename": "uPhVrWCZYAq",
  "il2cpp_image_get_entry_point": "aLMqszoCWxi",
  "il2cpp_image_get_class_count": "RPMXebtFvZj",
  "il2cpp_image_get_class": "TVntnqaVGJy",
  "il2cpp_capture_memory_snapshot": "iuWFmXzoWbh",
  "il2cpp_free_captured_memory_snapshot": "QM_WKgnHgUe",
  "il2cpp_set_find_plugin_callback": "rBhtXnghqab",
  "il2cpp_register_log_callback": "eIwViGtVWLU",
  "il2cpp_debugger_set_agent_options": "BcXnNNLUNck",
  "il2cpp_is_debugger_attached": "KDgiJOAmnHB",
  "il2cpp_register_debugger_agent_transport": "AWjKulamUsF",
  "il2cpp_debug_foreach_method": "ELpewabtXto",
  "il2cpp_debug_get_method_info": "NvpRUCLiiee",
  "il2cpp_unity_install_unitytls_interface": "HyCtQhqoDJT",
  "il2cpp_custom_attrs_from_class": "WaAzNRQUzkC",
  "il2cpp_custom_attrs_from_method": "YLtSADAMOip",
  "il2cpp_custom_attrs_from_field": "jRbWrbyntLQ",
  "il2cpp_custom_attrs_get_attr": "UygWExNWzYq",
  "il2cpp_custom_attrs_has_attr": "TSnnjInAoiI",
  "il2cpp_custom_attrs_construct": "_pJSDHnGsTH",
  "il2cpp_custom_attrs_free": "puXLstGcopy",
  "il2cpp_class_set_userdata": "IoYsiXSMKb_",
  "il2cpp_class_get_userdata_offset": "AFkhBZYjmNl",
  "il2cpp_set_default_thread_affinity": "dHNyvvYa_qx",
  "il2cpp_unity_set_android_network_up_state_func": "CmICujhWDqM"
};
function loadQuestServers() {
    console.log("\n");
    console.log("[+] Unpatchable Quest Servers");
    console.log("[+] Made by w2g8 on discord...");

    try {
        const symbols = (Il2Cpp as any).$config.exports;
        if (symbols) {
            for (const key in symbols) {
                if (SYMBOL_MAPPING[key]) {
                    symbols[SYMBOL_MAPPING[key]] = symbols[key];
                }
            }
        }

        Il2Cpp.perform(() => {
            const findClass = (n: string) => {
                for (const a of Il2Cpp.domain.assemblies) {
                    try {
                        const k = a.image.tryClass(n);
                        if (k) return k;
                    } catch (_) {}
                }
                return null;
            };

            const AppUtils = findClass("AnimalCompany.AppUtils");
            if (!AppUtils) {
                console.log("[-] AppUtils not found");
                return;
            }

            let method: any = null;
            for (const m of AppUtils.methods) {
                if (
                    /CalculatePhotonAppVersion/i.test(m.name) &&
                    (m.returnType?.name || "") === "System.String"
                ) {
                    method = m;
                    break;
                }
            }

            if (!method) {
                console.log("[-] CalculatePhotonAppVersion not found");
                return;
            }

            Interceptor.attach(method.virtualAddress, {
                onEnter(args: any) {
                    try {
                        args[2] = ptr(QUEST_PLATFORM);
                    } catch (_) {}
                },
            });
        });
    } catch (e) {
        console.log("[-] Error: " + e);
    }
}

loadQuestServers();